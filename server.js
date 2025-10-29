const express=require("express")
const connectDB = require("./config/db")
require("dotenv").config()
const userroutes=require("./app/routes/userRoutes")
const customerroutes=require("./app/routes/customerRoutes")
const caseroutes=require("./app/routes/caseRoutes")

connectDB()
const app=express()
app.use(express.json())


//routes
app.use("/api/users",userroutes)
app.use("/api/customers",customerroutes)
app.use("/api/cases",caseroutes)



app.listen(process.env.PORT,()=>{
    console.log(`server running on port ${process.env.PORT}`)
})