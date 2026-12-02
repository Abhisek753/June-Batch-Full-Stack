const express=require("express");
const { postStudent } = require("../controllers/studentController");

const router=express.Router();

router.get("/",(req,res)=>{
 res.send("This is student test");
});
router.get("/students",(req,res)=>{
 res.send("This is student route");
});
router.post("/student",postStudent);


module.exports=router
