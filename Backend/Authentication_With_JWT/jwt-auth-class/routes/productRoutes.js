const express=require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const route=express.Router();

route.get("/getproduct",async(req,res)=>{
   
      res.status(201).json({message:" Product fetched successfully"});
})
route.post("/add",authMiddleware,roleMiddleware("user","admin"),async(req,res)=>{
   
      res.status(201).json({message:" Product saved successfully"});
})


module.exports=route