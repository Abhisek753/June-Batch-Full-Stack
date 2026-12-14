const mongoose=require("mongoose");

const projectSchema= new mongoose.Schema({
    title:{type:String,required:true},
    budget:Number,
    status:{type:String,enum:['ongoing',"completed"],default:"ongoing"},
    employee:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Employee',
        required:true,
    },
},{timestamps:true});

module.exports=mongoose.model('Project',projectSchema);