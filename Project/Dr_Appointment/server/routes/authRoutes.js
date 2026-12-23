const express=require("express");
const { registerPatient, login,getme } = require("../controllers/authController");
const authenticate = require("../middlewares/authMiddleware");
const allowRoles = require("../middlewares/roleMiddleware");
const router=express.Router();

router.post('/register',registerPatient);
router.post('/login',login);
router.get("/getme",authenticate,allowRoles('admin','patient'),getme);

module.exports=router;

