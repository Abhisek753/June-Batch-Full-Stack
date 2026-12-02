const express=require("express");
const authRoutes=require("./routes/authRoutes");
const productRoute=require("./routes/productRoutes");
const connectDB = require("./config/db");
const authMiddleware = require("./middlewares/authMiddleware");
const dotenv=require("dotenv").config();
const port=process.env.PORT
const app=express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("home route");
});
app.use("/auth",authRoutes);
app.use("/product",authMiddleware,productRoute);

connectDB().then(()=>{
app.listen(port,()=>{
    console.log(`app is running at port ${port}`)
})
})
