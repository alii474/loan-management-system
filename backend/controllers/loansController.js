const db = require('../config/database');

const loansController = {
    // Apply for a loan
    applyLoan: async (req, res) => {
        try {
            const { amount, interestRate, duration } = req.body;
            const userId = req.user.id;

            // Validation
            if (!amount || !interestRate || !duration) {
                return res.status(400).json({ error: 'All fields are required' });
            }

            // Insert loan
            const [result] = await db.promise().query(
                'INSERT INTO loans (user_id, amount, interest_rate, duration) VALUES (?, ?, ?, ?)',
                [userId, amount, interestRate, duration]
            );

            res.status(201).json({
                message: 'Loan application submitted successfully',
                loanId: result.insertId
            });

        } catch (error) {
            console.error('Apply loan error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    // Get user's loans
    getMyLoans: async (req, res) => {
        try {
            const userId = req.user.id;

            const [loans] = await db.promise().query(
                'SELECT * FROM loans WHERE user_id = ?',
                [userId]
            );

            res.json(loans);

        } catch (error) {
            console.error('Get my loans error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    // Get loan details
    getLoanDetails: async (req, res) => {
        try {
            const { id } = req.params;
            const userId = req.user.id;

            const [loans] = await db.promise().query(
                'SELECT * FROM loans WHERE id = ? AND user_id = ?',
                [id, userId]
            );

            if (loans.length === 0) {
                return res.status(404).json({ error: 'Loan not found' });
            }

            res.json(loans[0]);

        } catch (error) {
            console.error('Get loan details error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};

module.exports = loansController;
