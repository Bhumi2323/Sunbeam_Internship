const express=require('express')
const dotenv=require('dotenv')
dotenv.config()
const db=require('./db')
const {success,error}=require('./util')
const app=express()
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
    res.json(success(rows))
})

//get
app.get('/course/:course_id',async (req,res)=>{
    const sql="select * from courses where course_id=?"
    const [rows]=await db.execute(sql,[req.params.course_id])
    if(rows[0])
        res.json(success(rows[0]))
    else
        res.json(error("Course not found"))
})


// POST
app.post('/course', async (req, res) => {

    const sql = `INSERT INTO courses
    (course_name, description, start_date, end_date, total_planned_hours, status)
    VALUES (?, ?, ?, ?, ?, ?)`

    const {
        course_name,
        description,
        start_date,
        end_date,
        total_planned_hours,
        status
    } = req.body

    const [result] = await db.execute(sql, [
        course_name,
        description,
        start_date,
        end_date,
        total_planned_hours,
        status
    ])

    if (result.affectedRows == 1) {
        res.json(success({
            course_id: result.insertId,
            course_name,
            description,
            start_date,
            end_date,
            total_planned_hours,
            status
        }, "Course added successfully"))
    }
    else {
        res.status(400).json(error("Not saved"))
    }
})

//put
app.put('/course/:course_id',async(req,res)=>{
const sql="UPDATE courses SET course_name=?,description=?,start_date=?,end_date=?,total_planned_hours=?,status=? WHERE course_id=?"
const {course_name,description,start_date,end_date,total_planned_hours,status}=req.body
const [result]=await db.execute(sql,[course_name,description,start_date,end_date,total_planned_hours,status,req.params.course_id])
res.json(success({count:result.affectedRows}))
})


//patch

app.patch('/course/:course_id/changecoursename/:newcoursename',async (req,res)=>{
    const sql="update courses set course_name=? where course_id=?"
    const [result]=await db.execute(sql,[req.params.newcoursename,req.params.course_id])
    res.json(success({count:result.affectedRows}))
})


//delete

app.delete('/course/:course_id',async (req,res)=>
{
    const sql="delete from courses where course_id=?"
    const [result]=await db.execute(sql,[req.params.course_id])
    res.json(success({count:result.affectedRows}))
})
