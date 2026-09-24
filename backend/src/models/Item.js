const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    required: true, 
    lowercase: true,
    enum: ['books', 'electronics', 'clothing', 'furniture', 'others']
  },
  condition: { 
    type: String, 
    required: true, 
    lowercase: true,
    enum: ['new', 'good', 'fair', 'poor'],
    default: 'good' // <-- Yeh field missing thi/strict thi, ab default set ho gaya hai
  },
  type: { 
    type: String, 
    required: true, 
    lowercase: true,
    enum: ['donate', 'lend', 'sell'] 
  },
  price: { type: Number, default: 0 },
  image: { type: String, default: '' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { 
    type: String, 
    enum: ['available', 'requested', 'completed'], 
    default: 'available' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);