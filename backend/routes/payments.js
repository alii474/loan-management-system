const express = require('express');
const router = express.Router();
const paymentsController = require('../controllers/paymentsController');
const auth = require('../middlewares/auth');

// Routes
router.get('/loan/:loanId', auth, paymentsController.getLoanPayments);
router.post('/pay/:paymentId', auth, paymentsController.markAsPaid);

module.exports = router;
