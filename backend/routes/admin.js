const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middlewares/auth');
const admin = require('../middlewares/admin');

// Routes
router.get('/users', auth, admin, adminController.getAllUsers);
router.put('/users/:id', auth, admin, adminController.updateUser);
router.get('/loans', auth, admin, adminController.getAllLoans);
router.put('/loans/:id/status', auth, admin, adminController.updateLoanStatus);
router.delete('/users/all', auth, admin, adminController.deleteAllUsers);
router.delete('/users/:id', auth, admin, adminController.deleteUser);

module.exports = router;
