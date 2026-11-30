const express=require("express");
const authRoutes=require("./routes/authRoutes");
const connectDB = require("./config/db");
const dotenv=require("dotenv").config();
const port=process.env.PORT
const app=express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("home route");
});
app.use("/auth",authRoutes);

connectDB().then(()=>{
app.listen(port,()=>{
    console.log(`app is running at port ${port}`)
})
})
