require('dotenv').config();
const express=require("express");
const connectDB=require("./config/db");
const authRoutes=require("./routes/authRoutes");
const app=express();
const port=process.env.PORT;
app.use(express.json());


app.get("/",(req,res)=>{
    res.send("home test route");
});

app.use("/api/auth",authRoutes);

connectDB();

app.listen(port,()=>{
  console.log(`server is running at port ${port}`)
})