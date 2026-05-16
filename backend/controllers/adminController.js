const db = require('../config/database');

const adminController = {
    getAllUsers: async (req, res) => {
        try {
            const [users] = await db.promise().query(
                'SELECT id, name, father_name, phone_number, home_address, permanent_address, cnic_number, email, role, created_at, updated_at FROM users ORDER BY id DESC'
            );

            res.json(users);
        } catch (error) {
            console.error('Admin get all users error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    getAllLoans: async (req, res) => {
        try {
            const [loans] = await db.promise().query(
                `SELECT l.*, u.name as user_name, u.email as user_email, u.father_name, u.phone_number, u.home_address, u.permanent_address, u.cnic_number
                 FROM loans l
                 JOIN users u ON u.id = l.user_id
                 ORDER BY l.id DESC`
            );

            res.json(loans);
        } catch (error) {
            console.error('Admin get all loans error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    updateLoanStatus: async (req, res) => {
        const connection = await db.promise().getConnection();
        try {
            const { id } = req.params;
            const { status } = req.body;

            if (!status || !['pending', 'approved', 'rejected'].includes(status)) {
                return res.status(400).json({ error: 'Invalid status' });
            }

            await connection.beginTransaction();

            // 1. Update loan status
            const [updateResult] = await connection.query(
                'UPDATE loans SET status = ? WHERE id = ?',
                [status, id]
            );

            if (updateResult.affectedRows === 0) {
                await connection.rollback();
                return res.status(404).json({ error: 'Loan not found' });
            }

            // 2. If approved, generate payment schedule
            if (status === 'approved') {
                // Fetch loan details
                const [loans] = await connection.query(
                    'SELECT amount, interest_rate, duration FROM loans WHERE id = ?',
                    [id]
                );
                
                const { amount, interest_rate, duration } = loans[0];
                const P = parseFloat(amount);
                const r = parseFloat(interest_rate) / 12 / 100;
                const n = parseInt(duration);

                // EMI Formula: E = [P * r * (1 + r)^n] / [((1 + r)^n) - 1]
                const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
                
                let remainingBalance = P;
                const today = new Date();

                for (let i = 1; i <= n; i++) {
                    const interestComponent = remainingBalance * r;
                    const principalComponent = emi - interestComponent;
                    remainingBalance -= principalComponent;

                    const dueDate = new Date(today);
                    dueDate.setMonth(today.getMonth() + i);

                    await connection.query(
                        `INSERT INTO payments (loan_id, installment_no, due_date, amount, principal, interest, status)
                         VALUES (?, ?, ?, ?, ?, ?, ?)`,
                        [id, i, dueDate, emi.toFixed(2), principalComponent.toFixed(2), interestComponent.toFixed(2), 'pending']
                    );
                }
            }

            await connection.commit();
            res.json({ message: `Loan status updated to ${status} and schedule generated` });

        } catch (error) {
            await connection.rollback();
            console.error('Admin update loan status error:', error);
            res.status(500).json({ error: 'Internal server error' });
        } finally {
            connection.release();
        }
    },

    // Delete all user records (admin only)
    deleteAllUsers: async (req, res) => {
        const connection = await db.promise().getConnection();
        try {
            await connection.beginTransaction();

            // Get counts before deletion
            const [userCount] = await connection.query('SELECT COUNT(*) as count FROM users');
            const [loanCount] = await connection.query('SELECT COUNT(*) as count FROM loans');
            const [paymentCount] = await connection.query('SELECT COUNT(*) as count FROM payments');

            // Delete in correct order (respecting foreign keys)
            await connection.query('DELETE FROM payments');
            await connection.query('DELETE FROM loans');
            await connection.query('DELETE FROM users');

            // Reset auto-increment counters
            await connection.query('ALTER TABLE users AUTO_INCREMENT = 1');
            await connection.query('ALTER TABLE loans AUTO_INCREMENT = 1');
            await connection.query('ALTER TABLE payments AUTO_INCREMENT = 1');

            await connection.commit();

            res.json({
                message: 'All user records deleted successfully',
                deletedCounts: {
                    users: userCount[0].count,
                    loans: loanCount[0].count,
                    payments: paymentCount[0].count
                }
            });

        } catch (error) {
            await connection.rollback();
            console.error('Admin delete all users error:', error);
            res.status(500).json({ error: 'Internal server error' });
        } finally {
            connection.release();
        }
    },

    // Update user information
    updateUser: async (req, res) => {
        try {
            const { id } = req.params;
            const { name, father_name, phone_number, home_address, permanent_address, cnic_number, email, role } = req.body;

            // Check if user exists
            const [users] = await db.promise().query('SELECT id FROM users WHERE id = ?', [id]);
            if (users.length === 0) {
                return res.status(404).json({ error: 'User not found' });
            }

            // Check if email is already taken by another user
            if (email) {
                const [emailCheck] = await db.promise().query(
                    'SELECT id FROM users WHERE email = ? AND id != ?',
                    [email, id]
                );
                if (emailCheck.length > 0) {
                    return res.status(400).json({ error: 'Email already exists' });
                }
            }

            // Check if CNIC is already taken by another user
            if (cnic_number) {
                const [cnicCheck] = await db.promise().query(
                    'SELECT id FROM users WHERE cnic_number = ? AND id != ?',
                    [cnic_number, id]
                );
                if (cnicCheck.length > 0) {
                    return res.status(400).json({ error: 'CNIC already exists' });
                }
            }

            // Update user
            const [result] = await db.promise().query(
                `UPDATE users SET 
                    name = ?, 
                    father_name = ?, 
                    phone_number = ?, 
                    home_address = ?, 
                    permanent_address = ?, 
                    cnic_number = ?, 
                    email = ?, 
                    role = ?,
                    updated_at = CURRENT_TIMESTAMP
                WHERE id = ?`,
                [name, father_name, phone_number, home_address, permanent_address, cnic_number, email, role, id]
            );

            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'User not found' });
            }

            // Return updated user
            const [updatedUser] = await db.promise().query(
                'SELECT id, name, father_name, phone_number, home_address, permanent_address, cnic_number, email, role, created_at, updated_at FROM users WHERE id = ?',
                [id]
            );

            res.json({
                message: 'User updated successfully',
                user: updatedUser[0]
            });

        } catch (error) {
            console.error('Admin update user error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    // Delete specific user and their loans
    deleteUser: async (req, res) => {
        const connection = await db.promise().getConnection();
        try {
            const { id } = req.params;

            await connection.beginTransaction();

            // Check if user exists
            const [users] = await connection.query('SELECT email FROM users WHERE id = ?', [id]);
            if (users.length === 0) {
                await connection.rollback();
                return res.status(404).json({ error: 'User not found' });
            }

            // Delete user's payments first
            const [paymentResult] = await connection.query(
                'DELETE p FROM payments p JOIN loans l ON p.loan_id = l.id WHERE l.user_id = ?',
                [id]
            );

            // Delete user's loans
            const [loanResult] = await connection.query('DELETE FROM loans WHERE user_id = ?', [id]);

            // Delete the user
            const [userResult] = await connection.query('DELETE FROM users WHERE id = ?', [id]);

            await connection.commit();

            res.json({
                message: 'User and all related data deleted successfully',
                deletedUser: users[0].email,
                deletedCounts: {
                    payments: paymentResult.affectedRows,
                    loans: loanResult.affectedRows,
                    users: userResult.affectedRows
                }
            });

        } catch (error) {
            await connection.rollback();
            console.error('Admin delete user error:', error);
            res.status(500).json({ error: 'Internal server error' });
        } finally {
            connection.release();
        }
    }
};

module.exports = adminController;
