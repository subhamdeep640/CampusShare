const mongoose=require('mongoose');
const requestSchema=new mongoose.Schema({
    item:{
        type:mongoose.Schema.ObjectId,
        ref:'Item',
        required:true
    },
    buyer:{
        type:mongoose.Schema.ObjectId,
        ref:'User',
        required:true
    },
    seller:{
        type:mongoose.Schema.ObjectId,
        ref:'User',
        required:true
    },
    message:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['pending','accepted','rejected'],
        default:'pending'
    }
},{timestamps:true});
module.exports=mongoose.model('request',requestSchema);