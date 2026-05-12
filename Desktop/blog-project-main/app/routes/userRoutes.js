const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.get('/', isAuthenticated, isAdmin, userController.getAllUsers);
router.delete('/:id', isAuthenticated, isAdmin, userController.deleteUser);

// API endpoints
router.get('/api/users', isAuthenticated, isAdmin, userController.apiGetAllUsers);
router.delete('/api/users/:id', isAuthenticated, isAdmin, userController.apiDeleteUser);

module.exports = router;
