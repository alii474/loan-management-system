const express = require('express');
const router = express.Router();
const passwordResetController = require('../controllers/passwordResetController');

// Request password reset
router.post('/request', passwordResetController.requestReset);

// Reset password with token
router.post('/reset', passwordResetController.resetPassword);

// Verify reset token
router.get('/verify', passwordResetController.verifyToken);

module.exports = router;
