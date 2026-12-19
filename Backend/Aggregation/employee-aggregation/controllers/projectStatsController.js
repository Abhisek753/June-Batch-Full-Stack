const Project=require("../models/Project");
const Employee=require("../models/Employee");


const projectWithEmployee = async (req, res) => {
        try{
          const result=await Project.aggregate([
            { $lookup:{
                from:"employees",
                localField:"employee",
                foreignField:"_id",
                as:"employee"
            }},
            { $unwind:"$employee"},
            {$project:{
                _id:1,
                title:1,
                budget:1,
                employeeName:"$employee.name",
                employeeSalary:"$employee.salary",
                department:"$employee.department"
            }}
          ])
          res.status(200).json(result);
        }catch(error){
            console.error("Error fetching project with employee:", error);
            res.status(500).json({ message: "Internal server error",error:error.message});
        }
}
const employeeProjects = async (req, res) => {
    
}
const budgetByDepartment = async (req, res) => {
    try{
       const result=await Employee.aggregate([
        {$lookup:{
            from:"projects",
            localField:"_id",
            foreignField:"employee",
            as:"projects"
        }},
        {$unwind:"$projects"},
        {$group:{
            _id:"$department",
            totalBudget:{$sum:"$projects.budget"},
            projects:{$sum:1}
        },}
       ])
       res.status(200).json(result);
    }catch(error){
        console.error("Error fetching budget by department:", error);
        res.status(500).json({ message: "Internal server error",error:error.message});
    }
}

module.exports = {
    projectWithEmployee,
    employeeProjects,
    budgetByDepartment
}