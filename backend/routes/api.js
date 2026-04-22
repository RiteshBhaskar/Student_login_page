const express = require('express');
const router = express.Router();
const { registerStudent, loginStudent } = require('../controllers/authController');
const { getProfile, updateCourse, updatePassword } = require('../controllers/studentController');
const { verifyToken } = require('../middleware/authMiddleware');

// Auth Routes (Public)
router.post('/register', registerStudent);
router.post('/login', loginStudent);

// Profile Routes (Protected)
router.get('/profile', verifyToken, getProfile);
router.put('/update-course', verifyToken, updateCourse);
router.put('/update-password', verifyToken, updatePassword);

module.exports = router;
