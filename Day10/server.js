const express=require('express')
require('dotenv').config()
const {success,error}=require('./util')
const userRouter=require('./users')
const app=express()
app.use(express.json())
app.use("/users",userRouter)


// error handling middleware 
//  executed only of exception occurs


//start and listern
app.listen(process.env.PORT,(err)=>{
    console.log(`port started at: ${process.env.PORT}`)
})