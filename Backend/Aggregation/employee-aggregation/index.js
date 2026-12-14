
require("dotenv").config();
const express=require("express");
const connectDB=require("./config/db");
const employeeRoutes=require("./routes/employeeeStatsRoutes");
// const projectRoutes=require("./routes/projectRoutes");

const app=express();
app.use(express.json());

connectDB();

app.use("/api/employees/stats", employeeRoutes);
// app.use("/api/projects/stats", projectRoutes);

const PORT=process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});