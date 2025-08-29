const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    title:{
        type:String,
        required: true
    },
    price:{
        type:Number,
        required: true,
        min:0
    },
    description:{
        type:String,      
    },
    image:{
        type:String,
        required:true
    },
    avgRating: {
        type: Number,
        default: 0
    },
    reviews:[{
        type: mongoose.Types.ObjectId,
        ref: 'Review'
    }],
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
})
module.exports = mongoose.model('Product',productSchema);