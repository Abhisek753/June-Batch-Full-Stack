
require("dotenv").config();
const express=require("express");
const connectDB=require("./config/db");
const employeeStatsRoutes=require("./routes/employeeeStatsRoutes");
const projectStatsRoutes=require("./routes/projectStatsRoutes");

const app=express();
app.use(express.json());

connectDB();

app.use("/api/employees/stats", employeeStatsRoutes);
app.use("/api/projects/stats", projectStatsRoutes);


const PORT=process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});