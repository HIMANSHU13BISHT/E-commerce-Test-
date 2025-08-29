require('dotenv').config();
const express = require('express');
const app = express();
const path = require('path');
const ejsMate = require('ejs-mate');
const mongoose =  require('mongoose');
const methodOverride = require('method-override');
const MongoStore = require('connect-mongo');
const connectFlash = require('connect-flash');
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const UserModel = require('./models/User.model');
const mongo_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/E-Com-Dec10-3';
const PORT =    process.env.PORT || 8000;

mongoose.connect('mongodb://127.0.0.1:27017/E-Com-Dec10-3')
    .then(()=> console.log('E-Com-Dec10-3 connected!'))
    .catch(err => console.log(err))

    const secret = process.env.SECRET || 'URHZMIpUVMiT0qyKuuRjraKSiZcKo0q0';

const sessionConfig = {
    store: MongoStore.create({mongoUrl : mongo_URL}),
    secret : secret,//in .env file
    resave: false,
    saveUninitialized: true 
} 

app.engine('ejs',ejsMate);
app.set('views',path.join(__dirname,'views'));
app.set('view engine','ejs');

app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));
app.use(express.urlencoded({extended: false}));

app.use(session(sessionConfig));
app.use(connectFlash());

app.use((req,res,next) => {
    res.locals.user = req.user;
    res.locals.success = req.flash('success');
    res.locals.reject = req.flash('reject');
    next();
})

//initializing middleware for passport
app.use(passport.initialize());
app.use(passport.session());
//telling passport to check username and password using authenticate method provided by passport-local-mongoose 
passport.use(new LocalStrategy(UserModel.authenticate()));// authenticate function for auth of user
//tells passport to use passport-local-mongoose methods for add and remove user from session.
passport.serializeUser(UserModel.serializeUser());
passport.deserializeUser(UserModel.deserializeUser());

app.use((req,res,next)=> { 
    res.locals.user = req.user; //if user is loggedin then res.locals.user = req.user (user) exist in passport if it is loggedout it will remove it from passport automaticaly
    next();
})

app.get('/',(req,res)=> {
    res.render('home')
})

const productRoutes = require('./routes/product.routes');
const reviewRoutes = require('./routes/review.routes');
const authRoutes = require('./routes/auth.routes');
const cartRoutes = require('./routes/cart.routes');


//-------apis--
const productAPI = require('./routes/api/productapi');
const paymentAPI = require('./routes/api/paymentapi');

app.use(productRoutes);
app.use(reviewRoutes);
app.use(authRoutes);
app.use(cartRoutes);
app.use(productAPI);
app.use(paymentAPI);


app.listen(PORT,()=> {
    console.log(`SERVER is up at the \nhttp://localhost:${PORT}`)
})