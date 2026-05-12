const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');
const upload = require('../middleware/upload');
const { isAuthenticated } = require('../middleware/auth');

router.get('/register', authController.getRegister);
router.post('/register', upload.single('profileImage'), authController.register);

router.get('/login', authController.getLogin);
router.post('/login', authController.login);

router.get('/logout', isAuthenticated, authController.logout);

// API endpoints
router.post('/api/auth/register', upload.single('profileImage'), authController.register);
router.post('/api/auth/login', authController.login);
router.get('/api/auth/logout', isAuthenticated, authController.logout);

module.exports = router;
