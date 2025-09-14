const express=require("express")
const airoute=require("./routes/ai.route.js")
const cors=require("cors")
const app=express()
app.use(cors())
app.use(express.json())
app.use('/ai',airoute)
module.exports=app;
