const Employee = require("../models/Employee");

const matchEmployees=async (req, res) => {
    
    try{
        const department=req.query.department || "IT";
        const result=await Employee.aggregate([
            { $match: { department: department,salary:{ $gt:40000} } },
            { $sort: { salary: -1 } },
            {$project:{name:1,salary:1,age:1,_id:0}}
            // { $limit : 2}
        ])

        res.status(200).json(result);

    }catch(error){
        console.error("Error matching employees:", error);
            res.status(500).json({ message: "Internal server error",error:error.message});

    }

}


const projectEmployees=async (req,res)=>{
   try{
       const result= await Employee.aggregate([
        {$match:{department:"IT"}},
        {$project: {_id:0,name:1,salary:1,location:1}}
    
       ])
       res.status(200).json(result);
   }catch(error){
    console.error("Error matching employees:", error);
        res.status(500).json({ message: "Internal server error",error:error.message});

   }
}
const sortBySalary=async(req,res)=>{
    try{
      const result=await Employee.aggregate([
        {$sort :{salary:-1}},
        {$project:{_id:0,name:1,department:1,salary:1}},
      ])
     res.status(200).json(result);
    }catch(err){
        res.status(500).json({ message: "Internal server error",error:error.message});


    }

}
const topEarners=async(req,res)=>{
  try{
    const limit=Number(req.query.limit)||3;
     const result=await Employee.aggregate([
        {$sort:{salary:-1}},
        {$limit:limit},
        {$project:{_id:0,name:1,salary:1}}
        
     ])
     res.status(200).json(result);

  }catch(error){
    res.status(500).json({ message: "Internal server error",error:error.message});

  }
}
const paginateEmployee=async(req,res)=>{

    try{
        const page=Number(req.query.page)||1;
        const  limit=Number(req.query.limit)||3;
        const skip=(page-1)*limit;
        const result=await Employee.aggregate([
            {$sort:{name:1}},
            {$skip:skip},
            {$limit:limit},
            {$project:{_id:0,name:1,department:1}}
        ]);
     res.status(200).json({page,limit,data:result});
        
    }catch(error){
    res.status(500).json({ message: "Internal server error",error:error.message});

    }


}
const countEmployees=async(req,res)=>{
  try{
    const city=req.query.city || "Mumbai";
    const result=await Employee.aggregate([
        {$match:{city:city}},
        {$count:"totalEmployees"}
    ])
    res.status(200).json(result[0] || {totalEmployees:0});
  }catch(error){
    res.status(500).json({ message: "Internal server error",error:error.message})
}
}
const annualSalary=async(req,res)=>{
   try{
    const result=await Employee.aggregate([
        {$addFields:{annualSalary:{$multiply:["$salary",12]},bonus:{$multiply:["$salary",0.1]}}},
        {$project:{_id:0,name:1,salary:1,annualSalary:1,bonus:1}},
        {$sort:{annualSalary:-1}}
    ])
    res.status(200).json(result);
   }catch(error){
    res.status(500).json({ message: "Internal server error",error:error.message})
   }
}
const groupByDepartment=async(req,res)=>{
    try{
        const result=await Employee.aggregate([
            {$group:{_id:"$department",totalEmployees:{$sum:1},averageSalary:{$avg:"$salary"}}},
            {$project:{_id:0,department:"$_id",totalEmployees:1,averageSalary:1}},
            {$sort:{totalEmployees:-1}}
        ])
        res.status(200).json(result);
    }catch(error){
        res.status(500).json({ message: "Internal server error",error:error.message})
    }
}
const skillReports=(req,res)=>{

}
const companySummary=(req,res)=>{

}
const unwindSkills=(req,res)=>{

}


module.exports={matchEmployees,projectEmployees,sortBySalary,topEarners,paginateEmployee,countEmployees,annualSalary,groupByDepartment,skillReports,companySummary,unwindSkills};