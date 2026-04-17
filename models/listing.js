const mongoose=require('mongoose');
const listingSchema=new mongoose.Schema({
    title:{
        type:String,
        required:[true,'Title is required.'],
        trim:true
    },
    description:{
        type:String,
        required:[true,'Description is required.'],
        trim:true
    },
    image:{
        type:String,
        trim:true,
        default:'https://via.placeholder.com/400x300?text=No+Image'
    },
    price:{
        type:Number,
        required:[true,'Price is required.'],
        min:[0,'Price must be a positive number.']
    },
    location:{
        type:String,
        required:[true,'Location is required.'],
        trim:true
    },
    country:{
        type:String,
        required:[true,'Country is required.'],
        trim:true
    }
});
const Listing=mongoose.model('Listing',listingSchema);
module.exports=Listing;
   