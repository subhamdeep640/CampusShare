const express = require('express');
const { getItems, getMyItems, createItem, deleteItem } = require('../controllers/itemController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(getItems).post(protect, createItem);
router.get('/my-items', protect, getMyItems);
router.route('/:id').delete(protect, deleteItem);

module.exports = router;