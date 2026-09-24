const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const upload = require('../middleware/uploadMiddleware');
const protect = require('../middleware/authMiddleware');
const router = express.Router();


router.post('/register', upload.single('image'), register);
router.post('/login', login);
router.get('/me', protect, getMe);
module.exports = router;