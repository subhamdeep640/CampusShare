const request=require('../models/request');
exports.sendRequest=async(req,res,next)=>{
    try{
        const { itemId, sellerId, message }=req.body;
        if(!itemId || !sellerId || !message){
            return res.status(400).json({success:false,message:"Please provide all the details"});
        }
        if(req.user._id.toString()===sellerId.toString()){
            return res.status(400).json({success:false,message:"You cannot request your own item"});
        }
        const newRequest=await request.create({
            item: itemId,
            buyer: req.user._id, // Comes from 'protect' auth middleware
            seller: sellerId,
            message
        });
        res.status(201).json({
            success:true,
            message:"Succesfull",
            data:newRequest
        }
        );
    }catch(error){
        next(error);
    }
};
exports.getSellerRequests=async(req,res,next)=>{
    try{
        const requests=await request.find({seller:req.user._id})
        .populate('item', 'title image price type')
        .populate('buyer', 'name email');
        res.status(200).json({
            success: true,
            message: "Yeh rahi aapke items ki incoming requests!",
            data:requests
        });
    }catch(error){
        next(error);
    }
};
exports.updateRequestStatus = async (req, res, next) =>{
    try{
        const{status}=req.body;
        const requestId=req.params.id;
        const foundRequest=await request.findById(requestId);
        if (!foundRequest) {
           return res.status(404).json({ success: false, message: 'Request not found' });
        }
        if(foundRequest.seller.toString()!==req.user._id.toString()){
           return res.status(404).json({ success: false, message: 'Not authorized' });
        }
        foundRequest.status=status;
        await foundRequest.save();
        res.status(200).json({
            success:true,
            message:'Request has been ${status}',
            data:foundRequest
        });
    }catch(error){
        next(error);
    }
};
exports.getBuyerRequests = async (req, res, next) => {
  try {
    const requests = await request.find({ buyer: req.user._id })
      .populate('item', 'title image price type')
      .populate('seller', 'name email');

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests
    });
  } catch (error) {
    next(error);
  }
};
