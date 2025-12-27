const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


// register user

exports.register = async (req, res) => {
  try{
    const {name, email, password, role, bankName} = req.body;

    let user = await User.findOne({email});
    if(user) return res.status(400).json({msg: 'User already exists'});

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user= new User({name, email, password: hashedPassword, role, bankName});
    await user.save();

    res.status(201).json({msg: 'User registered successfully'});
  }
  catch(err){
    res.status(500).json({error: err.message});
  }
}

// login user

exports.login = async (req, res) => {
  try{
    const {email, password} = req.body;

    const user = await User.findOne({email});
    if (!user) return res.status(400).json({msg: "User not found"});

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({msg: "Invalid credentials"});
    const token = jwt.sign({id: user._id, role: user.role}, process.env.JWT_SECRET, {expiresIn: '1d'});

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        bankName: user.bankName
      }
    });
  }
  catch( err){
    res.status(500).json({error: err.message});
  }
};