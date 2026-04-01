const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Only SuperAdmin
router.get(
  '/',
  authMiddleware,
  roleMiddleware('superadmin'),
  userController.getAllAdmins
);

router.patch(
  '/:id/toggle',
  authMiddleware,
  roleMiddleware('superadmin'),
  userController.toggleAdmin
);

router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('superadmin'),
  userController.deleteAdmin
);

module.exports = router;