const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Register User
const registerUser = async (req, res) => {
  try {
    const { fullName, email, password, phone } = req.body;

    // Check required fields
    if (!fullName || !email || !password) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Create new user
    const user = await User.create({
      fullName,
      email,
      password,
      phone,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


const loginUser = async(req, res) =>{
  try{
    const { email, password} = req.body;

    if(!email || !password){
      return res.status(400).json({
        message:"Email and Password are required",

      });

    }
    //find user

    const user = await User.findOne({email});
    if(!user){
      return res.status(401).json({
        message:"Invalid email or password",
      });
    }

    //Compare password
    const isMatch = await user.comparePassword(password);
    if(!isMatch){
      return res.status(401).json({
        message:"Invalid email or password",
      });
    }

    //Generate JWT
    const token = jwt.sign({
      id: user.id,
      role: user.role,
    },
  process.env.JWT_SECRET,
{
  expiresIn: process.env.JWT_EXPIRES_IN,

});
res.status(200).json({
  message: "Login successful",
  token,
  user:{
    id: user._id,
    fullName:user.fullName,
    email: user.email,
    role:user.role,
  },
});
  }
  catch(error){
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


module.exports = {
  registerUser,
  loginUser,
};