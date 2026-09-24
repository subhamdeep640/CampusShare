const express = require('express');
const router=express.Router();
const{sendRequest,getSellerRequests,updateRequestStatus,getBuyerRequests}=require('../controllers/requestController');
const protect=require('../middleware/authMiddleware');
router.post('/',protect,sendRequest);
router.get('/seller', protect, getSellerRequests);
router.put('/:id', protect, updateRequestStatus);
router.get('/buyer', protect, getBuyerRequests);
module.exports=router;