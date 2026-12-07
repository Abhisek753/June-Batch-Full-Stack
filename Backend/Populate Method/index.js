require("dotenv").config();
const express=require("express");
const connectDB=require("./config/db");
const bookRoutes=require("./routes/bookRoutes");
const authorRoutes=require("./routes/authorRoutes");
const PORT=process.env.PORT || 5000;

const app=express();
connectDB();
app.use(express.json());
app.use("/api/books",bookRoutes);
app.use("/api/authors",authorRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running at port ${PORT}`)
})

