const express = require('express');
const router = express.Router();
const loansController = require('../controllers/loansController');
const auth = require('../middlewares/auth');
const { validate, schemas } = require('../middlewares/validation');

// Routes
router.post('/apply', auth, validate(schemas.applyLoan), loansController.applyLoan);
router.get('/my-loans', auth, loansController.getMyLoans);
router.get('/:id', auth, loansController.getLoanDetails);

module.exports = router;
