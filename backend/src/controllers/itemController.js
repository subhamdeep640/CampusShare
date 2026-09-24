const Item = require('../models/Item');

// Get all items with optional category, type, and search filtering
exports.getItems = async (req, res, next) => {
  try {
    const { category, type, search } = req.query;
    let query = {};

    if (category) query.category = category;
    if (type) query.type = type;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const items = await Item.find(query).populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
};

// Get logged-in user's items
exports.getMyItems = async (req, res, next) => {
  try {
    const items = await Item.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
};

// Create a new item
exports.createItem = async (req, res, next) => {
  try {
    req.body.user = req.user._id;
    const item = await Item.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// Delete an item
exports.deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }
    if (item.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this item' });
    }
    await item.deleteOne();
    res.json({ success: true, message: 'Item removed' });
  } catch (error) {
    next(error);
  }
};