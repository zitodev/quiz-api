const User = require('../models/userModel')
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt')


//registration controller
const registerUser = async (req, res)=>{ 
    try {
        const {name, email, password, role} = req.body;
        const exitingUser = await User.findOne({email});        
        if(exitingUser){
            return res.status(404).json({message: "User Already exist!"})
        }
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            role,
            password: hashPassword

        });
        await newUser.save();
        if(!newUser){
            return res.status(402).json({message: "User registration Failed!"})
        }
        res.status(201).json({message: "Registration successful!!"})
    } catch (err) {
         console.error(err.message);
    }
  
}

//login controller
const loginUser = async(req, res)=>{
    const MAX_ATTEMPS = 5;
    const LOCK_TIME = 30 * 60 * 1000 //30 minutes

    const{email, password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        return res.status(404).json({message: "User not found!"})
    }
    //check if account is locked
    if(user.isLocked()){
        return res.status(403).json({
            message: "Account locked. Try again later."
        });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        user.loginAttempts += 1;

        if(user.loginAttempts >= MAX_ATTEMPS){
            user.lockUntil = Date.now() + LOCK_TIME;
        }
        await user.save();
        return res.status(402).json({message: "Incorrect password!"})
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET,{expiresIn:"1d"});

    user.loginAttempts = 0;
    user.lockUntil = undefined;
    await user.save();

    res.status(201).json({
        success: true,
        message: "Login Successful",
        token
    })

}


//user change password
const updateUser = async(req, res)=>{
    try {
        const {oldPassword, newPassword} = req.body;
        
        const userId = req.userInfo.id;
        const user = await User.findById(userId);

        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if(!isMatch){
            return res.status(403).json({message: "Old password incorrect"})
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(newPassword, salt);
        user.password = hashPassword;
        await user.save();

        res.json({message: "user password updated"});
        
    } catch (error) {
        res.status(500).json({message: error.message})
        
    }
}

//delete user
const deleteUser = async(req, res)=>{
    try {
        const user = await User.findByIdAndDelete(req.userInfo.id);
        res.json({message: "user deleted"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
   
}
module.exports = {registerUser, loginUser, updateUser, deleteUser};