// const express = require('express');
// const router = express.Router();
const router = require('express').Router();
const ProductModel = require('../models/Product.model');
const ReviewModel = require('../models/Review.model');
const { validator,isLoggedIn } = require('../middlewares/auth');

router.post('/products/:productId/reviews',isLoggedIn, async (req, res) => {
try {
    const { productId } = req.params;
    const { rating, comment } = req.body; 

    const review = await ReviewModel.create({ rating, comment });

    const product = await ProductModel.findById(productId);
    product.reviews.push(review._id);
    await product.save();

    // res.redirect(`/products/${productId}`);
    req.flash('success','review posted!');

     
    // console.log(req.flash('msg'));
    res.redirect('back');
}catch (e) {
    res.render('error',{err: e.message})
}
})

router.delete('/products/:productId/review/:reviewId',isLoggedIn, async (req, res) => {
    const { productId, reviewId } = req.params;
    const product = await ProductModel.findById(productId);
    const index = product.reviews.findIndex(id => id == reviewId)

    product.reviews.splice(index, 1);
    await product.save();

    await ReviewModel.findByIdAndDelete(reviewId);

    res.redirect('back');
})

module.exports = router;