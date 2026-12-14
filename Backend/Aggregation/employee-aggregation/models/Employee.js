const mongoose=require("mongoose");

const employeeSchema= new mongoose.Schema({
    name:{type:String,required:true},
    department:{type:String,enum:['IT','HR','Sales'],required:true},
    city:String,
    salary:{type:Number,required:true},
    age:Number,
    gender:{type:String,enum:['Male','Female']},
    skills:{String},
    isActive:{type:Boolean,default:true},
    joiningDate:Date,
},{timestamps:true});

module.exports=mongoose.model('Employee',employeeSchema);