const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authorize = require('../middleware/authMiddleware');

router.post('/register', authController.register);
router.post('/login', authController.login);

// Admin only
router.get('/users', authorize(['Admin']), authController.getAllUsers);

// Bonus permission demo routes
router.get('/dashboard', authorize(['Admin', 'Editor', 'Viewer']), (req, res) => {
  res.json({ message: `Welcome ${req.user.username}! Role: ${req.user.role}` });
});

router.post('/content', authorize(['Admin', 'Editor']), (req, res) => {
  res.json({ message: `${req.user.role} can create content` });
});

module.exports = router;