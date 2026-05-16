const db = require('../config/database');

const paymentsController = {
    getLoanPayments: async (req, res) => {
        try {
            const { loanId } = req.params;
            const userId = req.user.id;

            const [loans] = await db.promise().query(
                'SELECT id FROM loans WHERE id = ? AND user_id = ?',
                [loanId, userId]
            );

            if (loans.length === 0) {
                return res.status(404).json({ error: 'Loan not found' });
            }

            const [payments] = await db.promise().query(
                'SELECT * FROM payments WHERE loan_id = ? ORDER BY installment_no ASC',
                [loanId]
            );

            res.json(payments);
        } catch (error) {
            console.error('Get loan payments error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    },

    markAsPaid: async (req, res) => {
        try {
            const { paymentId } = req.params;
            const userId = req.user.id;

            const [rows] = await db.promise().query(
                `SELECT p.id, p.status, p.loan_id
                 FROM payments p
                 JOIN loans l ON l.id = p.loan_id
                 WHERE p.id = ? AND l.user_id = ?`,
                [paymentId, userId]
            );

            if (rows.length === 0) {
                return res.status(404).json({ error: 'Payment not found' });
            }

            const payment = rows[0];

            if (payment.status === 'paid') {
                return res.status(400).json({ error: 'Payment is already marked as paid' });
            }

            await db.promise().query(
                "UPDATE payments SET status = 'paid', payment_date = NOW() WHERE id = ?",
                [paymentId]
            );

            res.json({ message: 'Payment marked as paid' });
        } catch (error) {
            console.error('Mark payment as paid error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};

module.exports = paymentsController;
