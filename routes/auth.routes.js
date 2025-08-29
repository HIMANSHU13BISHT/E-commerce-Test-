const router = require('express').Router();
const UserModel = require('../models/User.model');
const passport = require('passport');


router.get('/login',(req,res) => {
    res.render('auth/login');
})

router.get('/register',(req,res)=> {
    res.render('auth/register');
})

router.post('/register',async(req,res) => {
    try {
        const {username,email,password,role} = req.body;
        const user = new UserModel({username,email,role});
        await UserModel.register(user,password);    
        req.flash('success','Welcome You Are Registered Successfully!');
        res.redirect('/products');
    } catch (e) {
    //    console.log(e.message);
       req.flash('reject',e.message);
       res.redirect('/login');
    } 
})


router.post('/login', passport.authenticate('local', {
    failureRedirect: '/login',failureFlash:true,
    // successRedirect: '/products',successFlash:true
}),(req,res) => {
    req.flash('success','welcome to products');
    res.redirect('/products');
})

router.post('/logout',(req,res,next) => {
    req.logout(function (err) {
        if (err) { return next(err); }
        // console.log('logged out successfully')
        res.redirect('/login');
    });
});

module.exports = router; 