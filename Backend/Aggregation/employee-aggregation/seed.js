require("dotenv").config();
const mongoose=require("mongoose");
const Employee=require("./models/Employee");
const Project=require("./models/Project");

async function seed(){

   await mongoose.connect(process.env.MONGO_URI);
    await Employee.deleteMany({});
    await Project.deleteMany({});

    const employees=await Employee.insertMany([
        {name:"Rahul",department:'IT',city:"Mumbai",salary:60000,age:26,gender:"Male",skills:["js","react"],joiningDate:new Date('2022-03-10')},
         {name:"Priya",department:'IT',city:"Pune",salary:75000,age:29,gender:"Female",skills:["node","mongodb","react"],joiningDate:new Date('2021-07-15')},
          {name:"Amit",department:'Sales',city:"Delhi",salary:40000,age:31,gender:"Male",skills:["communication","excel",],joiningDate:new Date('2023-01-20')},
           {name:"Sneha",department:'HR',city:"Mumbai",salary:45000,age:27,gender:"Female",skills:["recruitment","communication","react"],joiningDate:new Date('2022-11-05')},
            {name:"Karan",department:'IT',city:"Banglore",salary:90000,age:34,gender:"Male",skills:["java","aws","react"],joiningDate:new Date('2020-05-01')},
             {name:"Neha",department:'Sales',city:"Mumbai",salary:50000,age:25,gender:"Female",skills:["excel","negotiation","react"],joiningDate:new Date('2023-06-12')},
              {name:"Vikash",department:'HR',city:"Delhi",salary:38000,age:24,gender:"Male",skills:["js","html","css"],joiningDate:new Date('2024-02-01')},
               {name:"Anjali",department:'IT',city:"Pune",salary:55000,age:23,gender:"Female",skills:["node","mongodb","react"],joiningDate:new Date('2024-08-19')},

                {name:"Rohit",department:'Sales',city:"Banglore",salary:65000,age:35,gender:"Male",skills:["node","mongodb","react"],joiningDate:new Date('2021-01-10')},
                 {name:"Pooja",department:'HR',city:"Pune",salary:52000,age:30,gender:"Female",skills:["recruitment","payroll",],joiningDate:new Date('2022-09-25')},
    ]);

    const [rahul,priya,amit,sneha,karan,neha,vikash,anjali,rohit,pooja]=employees;

    const Projects=await Project.insertMany([
        {title:"Project A",budget:100000,status:"ongoing",employee:rahul._id},
        {title:"Project B",budget:150000,status:"completed",employee:priya._id},
        {title:"Project C",budget:200000,status:"ongoing",employee:amit._id},
        {title:"Project D",budget:120000,status:"completed",employee:sneha._id},
        {title:"Project E",budget:180000,status:"ongoing",employee:karan._id},
        {title:"Project F",budget:250000,status:"completed",employee:neha._id},
        {title:"Project G",budget:300000,status:"ongoing",employee:vikash._id},
        {title:"Project H",budget:220000,status:"completed",employee:anjali._id},
        {title:"Project I",budget:280000,status:"ongoing",employee:rohit._id},
        {title:"Project J",budget:350000,status:"completed",employee:pooja._id},
    ]);
    console.log("Data seeded successfully");

    await mongoose.disconnect();


}
seed();