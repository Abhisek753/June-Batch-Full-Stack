const express=require("express");
const studentRoutes=require("./routes/studentRoutes");
const app=express();

app.get("/",(req,res)=>{
    res.send("Welcome to express server");

})
app.get("/about",(req,res)=>{
    res.send("This is about page");
    
});
app.get("/contact",(req,res)=>{
    
    res.send("This is contact page");
    
});

app.use("/api",studentRoutes);



app.listen(5000,()=>{
    console.log("Server is runnnig on port 5000");
})