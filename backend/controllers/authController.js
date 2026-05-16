const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

const authController = {
    // User signup
    signup: async (req, res) => {
        try {
            const { name, fatherName, phoneNumber, homeAddress, permanentAddress, cnicNumber, password, email } = req.body;

            // Validation
            if (!name || !fatherName || !phoneNumber || !homeAddress || !permanentAddress || !cnicNumber || !password) {
                return res.status(400).json({ error: 'All required fields must be filled' });
            }

            if (password.length < 6) {
                return res.status(400).json({ error: 'Password must be at least 6 characters' });
            }

            // Check if user already exists by CNIC
            const [existingUser] = await db.promise().query(
                'SELECT id FROM users WHERE cnic_number = ?',
                [cnicNumber]
            );

            if (existingUser.length > 0) {
                return res.status(400).json({ error: 'CNIC already registered' });
            }

            // Check if email already exists (if email is provided)
            if (email) {
                const [existingEmail] = await db.promise().query(
                    'SELECT id FROM users WHERE email = ?',
                    [email]
                );

                if (existingEmail.length > 0) {
                    return res.status(400).json({ error: 'Email already registered' });
                }
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            // Insert user
            const [result] = await db.promise().query(
                'INSERT INTO users (name, father_name, phone_number, home_address, permanent_address, cnic_number, password, email) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                [name, fatherName, phoneNumber, homeAddress, permanentAddress, cnicNumber, hashedPassword, email || null]
            );

            // Generate JWT token
            const token = jwt.sign(
                { id: result.insertId, cnic: cnicNumber, role: 'user' },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );

            res.status(201).json({
                message: 'User registered successfully',
                token,
                user: { 
                    id: result.insertId, 
                    name, 
                    father_name: fatherName, 
                    phone_number: phoneNumber, 
                    home_address: homeAddress, 
                    permanent_address: permanentAddress, 
                    cnic_number: cnicNumber, 
                    role: 'user' 
                }
            });

        } catch (error) {
            console.error('Signup error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    // User login
    login: async (req, res) => {
        try {
            const { identifier, password } = req.body; // identifier can be CNIC or Email

            // Validation
            if (!identifier || !password) {
                return res.status(400).json({ error: 'Identifier and password are required' });
            }

            // Find user by CNIC or Email
            const [users] = await db.promise().query(
                'SELECT * FROM users WHERE cnic_number = ? OR email = ?',
                [identifier, identifier]
            );

            if (users.length === 0) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            const user = users[0];

            // Check password
            const isValidPassword = await bcrypt.compare(password, user.password);
            if (!isValidPassword) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            // Generate JWT token
            const token = jwt.sign(
                { id: user.id, email: user.email, cnic: user.cnic_number, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );

            // Remove password from response
            delete user.password;

            res.json({
                message: 'Login successful',
                token,
                user
            });

        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};

module.exports = authController;
