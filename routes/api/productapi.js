const express = require('express');
const router = express.Router();
const {isLoggedIn} = require('../../middlewares/auth');
const User = require('../../models/User.model')


router.post('/products/:productId/like',isLoggedIn,async (req,res)=> {
    const {productId} = req.params;
    const user = req.user;
    const isLike = req.user.wishList.includes(productId);
    if(isLike){
        req.user = await User.findByIdAndUpdate(user._id, { $pull: {wishList : productId}},{new: true})
        // const existingProductIndex = user.wishList.findIndex(itemId => itemId == productId)
        // user.wishList.splice(existingProductIndex,1);
    }
    else{
       req.user =  await User.findByIdAndUpdate(user._id, { $addToSet: {wishList : productId}},{new: true})
    //    user.wishList.push(productId);
    }
    //await user.save();
    res.json({
        success:true
    })
})






module.exports = router;