const express = require('express')
require('dotenv').config()
const router = express.Router()
const jwt = require('jsonwebtoken')
const db = require('./db')
const {authenticate} = require('./auth')
const {success, error} = require('./util')

router.post("/signin",async (req,res)=>{
    const {email,password}=req.body
    const sql="select * from users where email=?"
    const [rows]=await db.execute(sql,[email])
    if(rows.length==0)
    {
        res.json(error("invali email or password"))
        return
    }
    const user=rows[0]
    if(user.password==password)
    {
        const token=jwt.sign({id:user.id,email:user.email},process.env.JWT_SECRET)
        res.json(success({token,id:user.id,name:user.name,email:user.email}))
    }
    else{
        res.json(error("invalid email or password"))
    }
    
      
})


router.get("/", authenticate, async(req, res) => {
    const sql = "SELECT * FROM books"
    const [rows] = await db.execute(sql)
    res.json(success(rows))
})  
module.exports=router