const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Login (public)
router.post('/login', authController.login);

// Create Admin (only SuperAdmin)
router.post(
  '/create-admin',
  authMiddleware,
  roleMiddleware('superadmin'),
  authController.createAdmin
);

module.exports = router;