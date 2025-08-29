const ProductModel = require("../models/Product.model");

module.exports.isLoggedIn = (req,res,next)=> { 
    // console.log(req.xhr); // if true than it is (ajax) xml http req else not
    if(req.xhr && !req.isAuthenticated()){  //-----for handeling api req
       return res.status(401).json({
            success: false,
            msg: 'Please Login First'
        })
    }
    //----------non api work where page is send------
    if(!req.isAuthenticated()){
        return res.redirect('/login');
    }
    next();
}

module.exports.isSeller =(req,res,next) => {
    if(req?.user?.role === 'buyer') {     
        req.flash('reject','You are not authorized to do that!.')
      return  res.redirect('back');
    }
    next();
}

module.exports.isProductAuthor = async(req,res,next) => {
    const {id} = req.params;
    const product = await ProductModel.findById(id);

    if(!product.author || !product.author.equals(req.user._id)){
        req.flash('reject','You are not authorized!.');
        return res.redirect('back');
    }
    next();
}