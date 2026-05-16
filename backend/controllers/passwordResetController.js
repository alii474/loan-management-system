const db = require('../config/database');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

// Simple email transporter (in production, use real SMTP)
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER || 'test@example.com',
        pass: process.env.EMAIL_PASS || 'testpassword'
    }
});

const passwordResetController = {
    // Request password reset
    requestReset: async (req, res) => {
        try {
            const { email } = req.body;

            if (!email) {
                return res.status(400).json({ error: 'Email is required' });
            }

            // Check if user exists
            const [users] = await db.promise().query(
                'SELECT id, name, email FROM users WHERE email = ?',
                [email]
            );

            if (users.length === 0) {
                // Don't reveal if email exists or not for security
                return res.json({ 
                    message: 'If an account with that email exists, a password reset link has been sent.' 
                });
            }

            const user = users[0];

            // Generate reset token
            const resetToken = crypto.randomBytes(32).toString('hex');
            const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

            // Save reset token to database
            await db.promise().query(
                'UPDATE users SET reset_token = ?, reset_token_expiry = ? WHERE id = ?',
                [resetToken, resetTokenExpiry, user.id]
            );

            // In development, just return the token (in production, send email)
            if (process.env.NODE_ENV !== 'production') {
                return res.json({
                    message: 'Password reset link generated (development mode)',
                    resetToken: resetToken,
                    resetLink: `http://localhost:5175/reset-password?token=${resetToken}`
                });
            }

            // Send email (commented out for demo - configure SMTP in production)
            /*
            const resetLink = `http://localhost:5175/reset-password?token=${resetToken}`;
            
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: user.email,
                subject: 'Password Reset - Loan Management System',
                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                        <h2 style="color: #4f46e5;">Password Reset Request</h2>
                        <p>Hello ${user.name},</p>
                        <p>You requested a password reset for your Loan Management System account.</p>
                        <p>Click the link below to reset your password:</p>
                        <a href="${resetLink}" style="background-color: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
                            Reset Password
                        </a>
                        <p style="margin-top: 20px; color: #666;">This link will expire in 1 hour.</p>
                        <p style="color: #666;">If you didn't request this, please ignore this email.</p>
                    </div>
                `
            });
            */

            res.json({ 
                message: 'If an account with that email exists, a password reset link has been sent.' 
            });

        } catch (error) {
            console.error('Password reset request error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    // Reset password with token
    resetPassword: async (req, res) => {
        try {
            const { token, newPassword } = req.body;

            if (!token || !newPassword) {
                return res.status(400).json({ error: 'Token and new password are required' });
            }

            // Find user with valid reset token
            const [users] = await db.promise().query(
                'SELECT id FROM users WHERE reset_token = ? AND reset_token_expiry > NOW()',
                [token]
            );

            if (users.length === 0) {
                return res.status(400).json({ error: 'Invalid or expired reset token' });
            }

            const user = users[0];

            // Hash new password
            const bcrypt = require('bcryptjs');
            const hashedPassword = await bcrypt.hash(newPassword, 10);

            // Update password and clear reset token
            await db.promise().query(
                'UPDATE users SET password = ?, reset_token = NULL, reset_token_expiry = NULL WHERE id = ?',
                [hashedPassword, user.id]
            );

            res.json({ message: 'Password reset successful. You can now login with your new password.' });

        } catch (error) {
            console.error('Password reset error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    // Verify reset token
    verifyToken: async (req, res) => {
        try {
            const { token } = req.query;

            if (!token) {
                return res.status(400).json({ error: 'Token is required' });
            }

            const [users] = await db.promise().query(
                'SELECT id FROM users WHERE reset_token = ? AND reset_token_expiry > NOW()',
                [token]
            );

            if (users.length === 0) {
                return res.status(400).json({ error: 'Invalid or expired reset token' });
            }

            res.json({ valid: true });

        } catch (error) {
            console.error('Token verification error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};

module.exports = passwordResetController;
