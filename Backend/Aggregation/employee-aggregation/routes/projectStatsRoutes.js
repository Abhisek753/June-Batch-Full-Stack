const express=require("express");
const controller=require("../controllers/employeeStatesController");
const router=express.Router();

router.get("/project", controller.matchEmployees);

module.exports=router;