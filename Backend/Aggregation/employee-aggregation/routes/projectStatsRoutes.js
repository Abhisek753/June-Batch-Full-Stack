const express=require("express");
const controller=require("../controllers/projectStatsController");
const router=express.Router();

router.get("/with-employee", controller.projectWithEmployee);
router.get("/employee-projects", controller.employeeProjects);
router.get("/budget-by-department", controller.budgetByDepartment);

module.exports=router;