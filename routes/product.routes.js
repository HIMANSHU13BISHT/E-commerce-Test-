const express = require('express');
const Product = require('../models/Product.model');
const router = express.Router();
const { productSchema } = require('../validation/productSchema');
const { validator } = require('../middlewares/validator');
const { isLoggedIn, isSeller,isProductAuthor } = require('../middlewares/auth');

router.get('/products', async (req, res) => {
    try {
        const products = await Product.find({});
        res.render('product/index', { products });
    } catch (e) {
        res.render('error',{err: e.message})
    }
})


router.get('/products/new',isLoggedIn,isSeller, (req, res) => {
    try {
        res.render('product/new');
    } catch (e) {
        res.render('error',{err: e.message})
    }
})

router.post('/products', validator(productSchema),isLoggedIn,isSeller, async (req, res) => {
    try {
        const { title, price, description, image } = req.body;

        // const {error, value} = productSchema.validate({ title, price, description, image })
        // if(error) return res.send('Invalid Data');
    
        // return res.send('from product route')
        await Product.create({ title, price, description, image,author:req.user._id });
        
        req.flash('success','Product created successfully!!')
        res.redirect('/products');
    } catch (e) {
        res.render('error',{err: e.message})
    }
})

router.get('/products/:id', async (req, res) => {
    try {
        const id = req.params.id;
        // const products = await Product.find({_id: id});
        const product = await Product.findById(id).populate('reviews');
        res.render('product/show', { product , msg :req.flash('msg')});
    } catch (e) {
        res.render('error',{err: e.message})
    }
})

router.get('/products/:id/edit',isLoggedIn,isSeller,isProductAuthor, async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        res.render('product/edit', { product });
    } catch (e) {
        res.render('error',{err: e.message})
    }
})

router.put('/products/:id',isLoggedIn,isSeller,isProductAuthor,async (req, res) => {
    try {
        const { title, description, image, price } = req.body;
        const { id } = req.params;
        const existingProduct = await Product.findById(id);
    
        existingProduct.title = title;
        existingProduct.description = description;
        existingProduct.image = image;
        existingProduct.price = price;
    
        await existingProduct.save();
        req.flash('success','product edited successfully!!')
        res.redirect('/products');
    } catch (e) {
        res.render('error',{err: e.message})
    }
})

router.delete('/products/:id',isLoggedIn,isSeller,isProductAuthor, async (req, res) => {
    try {
        const { id } = req.params; 

        await Product.findByIdAndDelete(id);

        req.flash('success','product deleted successfully!!')
        res.redirect('/products');
    } catch (e) {
        res.render('error',{err: e.message})
    }
})

module.exports = router;