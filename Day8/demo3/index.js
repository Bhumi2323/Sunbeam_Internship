const dotenv=require('dotenv')
const express=require('express')
dotenv.config()
const app=express()

app.use(express.json())

//Start and listen server

app.listen(process.env.PORT,(err)=>{
    if(!err)
        console.log(`port stared at : ${process.env.PORT}`)
})

//get : express routes

app.get('/',(req,res)=>
{
    res.send("Hello from js")
})

//get: express routes

app.get('/greet',(rea,res)=>
{
    res.send("Hello from greet")
})

//get : express demo 
app.get('/product',(req,res)=>{
    res.json({
        id:1,
        name:"abc",
        age:23
    })
})

//post : express demo

app.post('/product',(req,res)=>{
    console.log("post ",req.body)
    res.send("prodect saved")
})