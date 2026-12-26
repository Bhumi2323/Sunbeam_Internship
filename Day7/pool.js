const mysql=require('mysql2/promise')
const dotenv=require('dotenv')
dotenv.config()


//create connction pool

const db=mysql.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT || 3306,
    database:process.env.DB_DATABASE,
    connectionLimit:10,
    waitForConnections:true
})

async function getAllCourses()
{
    try
    {
       // const sql="SELECT * FROM courses"
        const [rows]=await db.execute("SELECT * FROM courses")
        return rows
       // console.log(rows)
     }
     catch(err)
     {
        console.log(err)
     }
    
}
async function getCoursesByid(course_id) 
{
    try
    {
        const sql="SELECT * FROM courses WHERE course_id=?"
        const [rows]=await db.execute(sql,[course_id])
        return rows
    }   
    catch(err)
    {
        console.log(err)
    }
}
async function updateCousreName(course_id,course_name) 
{
    try
    {
    const sql="UPDATE courses set course_name=? WHERE course_id=?"
    const [rows]=await db.execute(sql,[course_name,course_id])
    return rows.affectedRows
    }
    catch(err)
    {
        console.log(err)
    }    
}


async function main()
{
    try
    {
       // const a=await getAllCourses()
       // console.log(a)

      // const a=await getCoursesByid(1)
       //console.log(a)

       const a=await updateCousreName(1,'abc')
       console.log(a)
    }
    catch(err)
    {
        console.log(err)
    }
    finally
    {
        await db.end()
    }
    
}
main()
