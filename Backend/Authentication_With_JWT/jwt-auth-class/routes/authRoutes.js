const express=require("express");
const route=express.Router();
const bcrypt=require("bcryptjs");
const User = require("../models/User");
const jwt=require("jsonwebtoken")
route.post("/register",async(req,res)=>{
    const {username,email,password,role}=req.body;
   try{
      if(!username || !email || !password){
        return res.status(400).json({message:"please provide all fields"});
      }
      const existingUser=await User.findOne({email});
      if(existingUser){
        return res.status(400).json({message:"user already exists"});
      }
      const hashedPassword=await bcrypt.hash(password,10);
      const user= new User({
        username,email,password:hashedPassword,role
      });
      await user.save();
      res.status(201).json({message:"user registered successfully"});
   }catch(error){
      res.status(500).json({message:"error registering user"});
   }

   
})

route.post("/login",async(req,res)=>{
    const {email,password}=req.body;  
    if(!email || !password){
        return res.status(400).json({message:"please provide all fields"});
    }
    try{
     const user=await User.findOne({email});
     if(!user){
        return res.status(400).json({message:"user does not exist"});
     }
     const isMatch=await bcrypt.compare(password,user.password);
      if(!isMatch){
        return res.status(400).json({message:"invalid credentials"});
      }
      const token =jwt.sign({id:user._id,role:user.role,username:user.username},process.env.JWT_SECRET,{ expiresIn: '1h' });
      res.status(200).json({message:"user logged in successfully",user:user,token:token});
    }catch(error){
      console.log(error)
        res.status(500).json({message:"error logging in user",error:error});
    }

});

module.exports=route