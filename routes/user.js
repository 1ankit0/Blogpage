const { Router } = require("express");
const {User,signinUser} = require("../models/usersModels");
const router = Router();
const {userValidation} = require("../validation/userValidation");


router.get("/signin", (req, res) => {
  res.render("signin");
});

router.post("/signin", async (req, res) => {
    const {email, password} = req.body;
    try {
      const user = await signinUser(email, password); 
      if (!user) {
        return res.send("Invalid email or password");
      }
      req.session.user = {
        _id: user._id,
        fullname: user.fullName,
        email: user.email,
        // createdBy: req.session.user._id
      };
  
      res.redirect("/blog/allblogs");
    } catch (error) {
      console.log("Sign In error", error);
      res.status(500).send("Sign In error");
    }
  });


router.get("/signup", (req, res) => {
  res.render("signup");
});

router.post("/signup", async (req, res) => {
  try {
    const validatedData = userValidation.parse(req.body);
    const { fullName, email, password } = validatedData;
    const existingUser = await User.findOne({ email });
    
    if (existingUser) {
      res.send("email already registered");
    } 
    else {
        await User.create({
        fullName,
        email,
        password,
      });
      
      return res.send("User created successfully");
    }
    
  } catch (err) {
    console.error(err);
    return res.send("Something went wrong");
  }
});

router.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/user/signin");
});


module.exports = router;
