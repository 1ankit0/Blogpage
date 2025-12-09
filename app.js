
require('dotenv').config();
const express =require('express');
const session = require('express-session');
const path = require('path');
const app = express();
const PORT =process.env.PORT || 9000;
const mongoose = require('mongoose');
const userRoute = require('./routes/user');
const blogRoute = require('./routes/blog');
const Blog = require('./models/blogsModel');
const setUser = require("./services/auth");

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.resolve("./public")));

app.use(session({
    secret: process.env.SESSION_SECRET,      
    resave: false,
    saveUninitialized: false,
  }));

app.use(setUser);

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB connected successfully"))
.catch(err => console.error(" MongoDB connection error:", err));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname,'views'));

app.get('/', async(req,res)=>{
    const allblogs = await Blog.find({});
    res.render('home',{blogs: allblogs});
})

app.use('/user', userRoute);
app.use('/blog', blogRoute);

console.log("for testing")



app.listen(PORT , () => console.log(`server is running on http://localhost:${PORT}`));
