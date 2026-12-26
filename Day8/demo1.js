//object with harad coded value
const p1={
    id:1,
    name:"bhumika",
    age:23
}
console.log(p1)

//js object value given in variable
const p2_id=20
const p2_name="sakshi"
const p2_age=23

const p2={
    id:p2_id,
    name: p2_name,
    age:p2_age
}
console.log(p2)

//create js boject using short hand property
const id=3
const name="abcc"
const price=233
const p3={id,name,price}
console.log(p3)

//object destructuing
function demo()
{
const {id,name,age}=p1
console.log("id:",id,"name:",name,"age:",age)
}
demo()

//array destructiong

function demo1()
{
    const array=[10,20,30]
    const [n1,n2,n3]=array
    console.log(n1,n2,n3)
}
demo1()


function demo2(a, b) {
    console.log(`a+b = ${a+b}`)
}

demo2(10, 20)

//anonymous function

const demo3=function(a,b)
{
    console.log(`ananoymous func:a+b = ${a+b}`)
}
demo3(10,20)

//lambda expression--- multiline

const demo4=(a,b)=>
{
    console.log(`a+b = ${a+b}`)
}
demo4(39,34)

//lambda function ---single line

const demo5=(a,b)=> console.log(a+b)
demo5(90,9)


//higherorder back function

function dooperation(a,b,op)
{
    op(a,b)
}
dooperation(10,20,(x,y)=> console.log(`a+b = ${x+y}`))

//call back
const a=[10,20,30,40]
a.forEach((i)=> console.log(i))