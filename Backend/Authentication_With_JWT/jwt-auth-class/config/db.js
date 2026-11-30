const mongoose=require("mongoose");

const connectDB=async()=>{
    try{
       await mongoose.connect("mongodb://127.0.0.1:27017/october_auth");
       console.log("MongoDB is connected successfully");
    }catch(err){
        console.log("Error in connecting DB")
    }
}
module.exports=connectDB;