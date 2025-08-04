const mongoose = require("mongoose");
const bcrypt = require('bcrypt');
const { lowercase } = require("zod");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      unique: true,
      require: true,
      lowercase:true
    },
    password: {
      type: String,
      require: true,
    },
    salt: {
      type: String,
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
  },
  { timestamps: true }
);
    
userSchema.pre("save",async function (next) {
  const user = this;

  if (!user.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(user.password, salt); 
    user.password = hashedPassword;
    next();
  } catch (error) {
    return next(error); 
  }

});


async function signinUser(email, password ,res){
  const user = await User.findOne({email});
  if(!user) {
      return
  }
  
  const match = await bcrypt.compare(password, user.password);
  if(!match) {
      return 
  }
  
  return user;
  }
    

const User = mongoose.model("user", userSchema);
module.exports = {User, signinUser};
