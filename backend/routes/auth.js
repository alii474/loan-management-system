const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const rateLimiter = require('../middlewares/rateLimiter');
const { validate, schemas } = require('../middlewares/validation');

// Rate limit: 5 requests per 15 minutes for auth routes
const authLimit = rateLimiter(15 * 60 * 1000, 5, 'Too many login/signup attempts. Please try again after 15 minutes.');

// Routes
router.post('/signup', validate(schemas.signup), authController.signup);
router.post('/login', validate(schemas.login), authController.login);

module.exports = router;
