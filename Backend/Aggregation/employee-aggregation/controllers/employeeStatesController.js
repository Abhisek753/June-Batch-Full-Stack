const Employee = require("../models/Employee");

const matchEmployees=async (req, res) => {
    
    try{
        const department=req.query.department || "IT";
        const result=await Employee.aggregate([
            { $match: { department: department } },
            { $sort: { salary: -1 } },
             {
        $limit : 2
    }
        ])

        res.status(200).json(result);

    }catch(error){
        console.error("Error matching employees:", error);
        res.status(500).json({ message: "Internal server error" });
    }

}

module.exports={matchEmployees};