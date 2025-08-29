const { ref, required } = require('joi');
const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose')
const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String
    },
    role:{
        type:String,
        required:true
    },
    wishList: [{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product'
    }],
    cart: [{
        productId:{
                type: mongoose.Schema.Types.ObjectId,
                ref:'Product',
                required:true
        },
        quantity: {
            type:Number,
            default:1
        }
    }]
})

userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model('User',userSchema);