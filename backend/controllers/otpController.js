const db = require('../config/database');
const crypto = require('crypto');

const otpController = {
    // Generate and send OTP
    generateOTP: async (req, res) => {
        try {
            const { cnicNumber, contactValue } = req.body;

            if (!cnicNumber || !contactValue) {
                return res.status(400).json({ error: 'CNIC and contact information are required' });
            }

            // Find user by CNIC
            const [users] = await db.promise().query(
                'SELECT id, name, email, phone_number FROM users WHERE cnic_number = ?',
                [cnicNumber]
            );

            if (users.length === 0) {
                return res.status(404).json({ error: 'User with this CNIC not found' });
            }

            const user = users[0];

            // Determine contact type and validate
            let contactType = null;
            if (contactValue.includes('@')) {
                contactType = 'email';
                if (user.email !== contactValue) {
                    return res.status(400).json({ error: 'Email does not match registered email' });
                }
            } else {
                contactType = 'phone';
                if (user.phone_number !== contactValue) {
                    return res.status(400).json({ error: 'Phone number does not match registered number' });
                }
            }

            // Generate 6-digit OTP
            const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
            const expiryTime = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

            // Delete any existing unused OTPs for this user
            await db.promise().query(
                'DELETE FROM otp_verification WHERE user_id = ? AND is_used = FALSE',
                [user.id]
            );

            // Save new OTP
            await db.promise().query(
                'INSERT INTO otp_verification (user_id, cnic_number, contact_value, contact_type, otp_code, expiry_time) VALUES (?, ?, ?, ?, ?, ?)',
                [user.id, cnicNumber, contactValue, contactType, otpCode, expiryTime]
            );

            // In development, return OTP for testing
            if (process.env.NODE_ENV !== 'production') {
                return res.json({
                    message: 'OTP generated successfully',
                    otpCode: otpCode, // Only in development
                    contactType: contactType,
                    expiryMinutes: 10
                });
            }

            // In production, send OTP via email/SMS service
            // For now, just return success
            res.json({
                message: 'OTP sent successfully',
                contactType: contactType,
                expiryMinutes: 10
            });

        } catch (error) {
            console.error('OTP generation error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    // Verify OTP and allow password reset
    verifyOTP: async (req, res) => {
        try {
            const { cnicNumber, contactValue, otpCode, newPassword } = req.body;

            if (!cnicNumber || !contactValue || !otpCode || !newPassword) {
                return res.status(400).json({ error: 'All fields are required' });
            }

            if (newPassword.length < 6) {
                return res.status(400).json({ error: 'Password must be at least 6 characters' });
            }

            // Find valid OTP
            const [otpRecords] = await db.promise().query(
                `SELECT ov.*, u.id as user_id 
                 FROM otp_verification ov 
                 JOIN users u ON ov.user_id = u.id 
                 WHERE ov.cnic_number = ? 
                 AND ov.contact_value = ? 
                 AND ov.otp_code = ? 
                 AND ov.expiry_time > NOW() 
                 AND ov.is_used = FALSE`,
                [cnicNumber, contactValue, otpCode]
            );

            if (otpRecords.length === 0) {
                return res.status(400).json({ error: 'Invalid or expired OTP' });
            }

            const otpRecord = otpRecords[0];

            // Hash new password
            const bcrypt = require('bcryptjs');
            const hashedPassword = await bcrypt.hash(newPassword, 10);

            const connection = await db.promise().getConnection();
            try {
                await connection.beginTransaction();

                // Update user password
                await connection.query(
                    'UPDATE users SET password = ? WHERE id = ?',
                    [hashedPassword, otpRecord.user_id]
                );

                // Mark OTP as used
                await connection.query(
                    'UPDATE otp_verification SET is_used = TRUE WHERE id = ?',
                    [otpRecord.id]
                );

                await connection.commit();

                res.json({ message: 'Password reset successfully' });

            } catch (error) {
                await connection.rollback();
                throw error;
            } finally {
                connection.release();
            }

        } catch (error) {
            console.error('OTP verification error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    // Resend OTP
    resendOTP: async (req, res) => {
        try {
            const { cnicNumber, contactValue } = req.body;

            if (!cnicNumber || !contactValue) {
                return res.status(400).json({ error: 'CNIC and contact information are required' });
            }

            // Find user
            const [users] = await db.promise().query(
                'SELECT id, name, email, phone_number FROM users WHERE cnic_number = ?',
                [cnicNumber]
            );

            if (users.length === 0) {
                return res.status(404).json({ error: 'User with this CNIC not found' });
            }

            const user = users[0];

            // Determine contact type and validate
            let contactType = null;
            if (contactValue.includes('@')) {
                contactType = 'email';
                if (user.email !== contactValue) {
                    return res.status(400).json({ error: 'Email does not match registered email' });
                }
            } else {
                contactType = 'phone';
                if (user.phone_number !== contactValue) {
                    return res.status(400).json({ error: 'Phone number does not match registered number' });
                }
            }

            // Check if there's an existing unused OTP (less than 2 minutes old)
            const [existingOTP] = await db.promise().query(
                `SELECT id FROM otp_verification 
                 WHERE user_id = ? 
                 AND is_used = FALSE 
                 AND expiry_time > DATE_ADD(NOW(), INTERVAL 8 MINUTE)`,
                [user.id]
            );

            if (existingOTP.length > 0) {
                return res.status(429).json({ error: 'Please wait before requesting a new OTP' });
            }

            // Generate new OTP
            const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
            const expiryTime = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

            // Delete any existing unused OTPs
            await db.promise().query(
                'DELETE FROM otp_verification WHERE user_id = ? AND is_used = FALSE',
                [user.id]
            );

            // Save new OTP
            await db.promise().query(
                'INSERT INTO otp_verification (user_id, cnic_number, contact_value, contact_type, otp_code, expiry_time) VALUES (?, ?, ?, ?, ?, ?)',
                [user.id, cnicNumber, contactValue, contactType, otpCode, expiryTime]
            );

            // In development, return OTP for testing
            if (process.env.NODE_ENV !== 'production') {
                return res.json({
                    message: 'OTP resent successfully',
                    otpCode: otpCode, // Only in development
                    contactType: contactType,
                    expiryMinutes: 10
                });
            }

            res.json({
                message: 'OTP resent successfully',
                contactType: contactType,
                expiryMinutes: 10
            });

        } catch (error) {
            console.error('OTP resend error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};

module.exports = otpController;
