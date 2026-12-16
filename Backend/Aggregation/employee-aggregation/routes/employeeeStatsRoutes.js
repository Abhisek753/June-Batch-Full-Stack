const express=require("express");
const controller=require("../controllers/employeeStatesController");
const router=express.Router();

router.get("/match", controller.matchEmployees);
router.get("/project",controller.projectEmployees);
router.get("/sort",controller.sortBySalary);
router.get("/top",controller.topEarners);
router.get("/page",controller.paginateEmployee);
router.get("/count",controller.countEmployees);
router.get("/annual",controller.annualSalary);
router.get("/by-department",controller.groupByDepartment);
router.get("/skills",controller.skillReports);
router.get("/company",controller.companySummary);
router.get("/unwind",controller.unwindSkills);



module.exports=router;