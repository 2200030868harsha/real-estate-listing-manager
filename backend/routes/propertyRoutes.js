const express = require('express');
const router = express.Router();

const propertyController = require('../controllers/propertyController');
const authMiddleware = require('../middleware/authMiddleware');

// Public Routes
router.get('/available', propertyController.getAvailableProperties);
router.get('/:id', propertyController.getPropertyById);

// Protected Routes
router.post('/', authMiddleware, propertyController.addProperty);
router.get('/', authMiddleware, propertyController.getAllProperties);
router.put('/:id', authMiddleware, propertyController.updateProperty);
router.delete('/:id', authMiddleware, propertyController.deleteProperty);
router.patch('/:id/status', authMiddleware, propertyController.updateStatus);

module.exports = router;