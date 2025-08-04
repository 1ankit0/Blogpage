const { Router } = require("express");
const multer = require('multer');
const router = Router();
const path = require('path')
const Blog = require('../models/blogsModel')
const Comment = require("../models/commentsModel");


router.get('/allblogs', async(req,res)=>{
  const allblogs = await Blog.find({});
  res.render('home',{blogs: allblogs});
})

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, path.resolve(`./public/uploads/`)) 
    },
    filename: function (req, file, cb) {
      const filename = `${Date.now()}-${file.originalname}`
      cb(null, filename);
    }
  })
  
  const upload = multer({ storage: storage });


router.get('/add-blog', (req,res)=>{
    res.render('addblog'
    ,{user: req.user}
    )
})

router.post('/', upload.single('coverImage'), async(req,res)=>{
    
   const {title, description } = req.body
 
   const blog = await Blog.create({
    title,
    description,
    createdBy: req.session.user._id,
    coverImage : `/uploads/${req.file.filename}`
   })
    return res.redirect(`/blog/${blog._id}`)
})

router.get('/myblogs', async (req, res) => {
  const user = req.session?.user;

  if (!user) {
    return res.redirect('/user/signin');
  }

  try {
    const blogs = await Blog.find({ createdBy: req.session.user._id });
    res.render('home', { blogs }); 
  } catch (error) {
    console.error("Error fetching user's blogs:", error);
    res.send("Something went wrong");
  }
});


router.get('/:id', async (req,res)=>{
    const blog = await Blog.findById(req.params.id)
    return res.render('blog',{
      blog,
      user : req.user
    });

})

router.post('/:id',async (req,res)=>{
   try {
    await Blog.findByIdAndDelete(req.params.id)
    const allblogs = await Blog.find({});
    res.render('home',{blogs: allblogs});
   } catch (error) {
    console.log("delete route issue is:",error)
    res.send(error)
   }
})

// router.post("/comment/:blogId", async (req, res) => {
//   await Comment.create({
//     content: req.body.content,
//     blogId: req.params.blogId,
//     createdBy: req.user._id,
//   });
//   return res.redirect(`/blog/${req.params.blogId}`);
// });

module.exports = router ;