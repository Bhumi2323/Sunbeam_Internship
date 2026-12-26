//import mysql packages

const mysql = require('mysql2/promise')

async function displayAllUsers() {
    try {
        const db = await mysql.createConnection
            ({
                host: 'localhost',
                port: 3306,
                user: 'root',
                password: 'root',
                database: 'databse1'

            })

        //Execute the query

        const [rows] = await db.execute('select * from student')
        //const [rows] = await db.execute('Select * from ')

        //display result 
        console.log(rows)

        //close the connection
        await db.end()
    }

    catch (err) {
        console.log(err)
    }
}


//Call function to display all users
displayAllUsers()