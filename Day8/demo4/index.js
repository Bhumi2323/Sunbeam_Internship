const express=require('express')
const dotenv=require('dotenv')
dotenv.config()
const app=express()
const db=require('./db')
app.use(express.json())

//start and listen server

app.listen(process.env.PORT,(err)=>{
    if(!err)
        console.log(`port opened at : ${process.env.PORT}`)
    else
        console.log(err)
})


//get
app.get('/course',async(req,res)=>{
    const sql="select * from courses"
    const [rows]=await db.execute(sql)
    res.json(rows)
})

//get
app.get('/course/:course_id',async (req,res)=>{
    const sql="select * from courses where course_id=?"
    const [rows]=await db.execute(sql,[req.params.course_id])
    if(rows[0])
        res.json(rows[0])
    else
        res.json("course not found")
})


//post
app.post('/course',async (req,res)=>{
    const sql="INSERT INTO courses VALUES(?,?,?,?,?,?,?)"
    /*const [result]=await db.execute(sql,
        [req.body.course_id,
        req.body.course_name,
        req.body.description,
        req.body.start_date,req.body.end_date,
        req.body.total_planned_hours,
        req.body.status]) */
    const {course_id,course_name,description,start_date,end_date,total_planned_hours,status}=req.body  
    const [rows]=await db.execute(sql,[course_id,course_name,description,start_date,end_date,total_planned_hours,status]) 
    if(rows.affectedRows==1)
        res.json("course  saved")
    else
       res.json("not saved")
})

//put
app.put('/course/:course_id',async(req,res)=>{
    const sql="UPDATE courses SET course_name=?,description=?,start_date=?,end_date=?,total_planned_hours=?,status=? WHERE course_id=?"
const {course_name,description,start_date,end_date,total_planned_hours,status}=req.body
const [result]=await db.execute(sql,[course_name,description,start_date,end_date,total_planned_hours,status,req.params.course_id])
if(result.affectedRows==1)
    res.json("course updated")
else
    res.json("course not updated")
})


//patch

app.patch('/course/:course_id/changecoursename/:newcoursename',async (req,res)=>{
    const sql="update courses set course_name=? where course_id=?"
    const [result]=await db.execute(sql,[req.params.newcoursename,req.params.course_id])
    if(result.affectedRows==1)
        res.json("course updated")
    else
        res.json("course not updated")
})

//delete

app.delete('/course/:course_id',async (req,res)=>
{
    const sql="delete from courses where course_id=?"
    const [result]=await db.execute(sql,[req.params.course_id])
    if(result.affectedRows==1)
        res.json("deleted")
    else
        res.json("not deleted")
})