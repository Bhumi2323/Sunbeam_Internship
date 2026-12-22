function f1()
{
    console.log("Function called");
}
f1();

function f2()
{
    return "Bhumika"
}
f2();

const res1=f1()
const res2=f2()

console.log(res1)
console.log(res2)

//defaut argumnet function

function add(n1=0,n2=0,n3=0,n4=0)
{
    console.log(n1+n2+n3+n4)
}
add()
add(10,20)
add(10,20,30)
add(10,20,30,40)
add(10,20,30,40,50)

console.log("Function as a variable")
function add1(n1,n2)
{
    console.log(n1+n2)
}
let myadd=add
add(10,20)
myadd(10,20)

console.log("Anonymous function")
const sub=function(n1,n2)
{
    console.log(n1-n2)
}
sub(10,5)

const mysqr=(n1)=>
{
    console.log(n1*n1)
}   
mysqr(5)

function higherOrderFunction(fn)
{
    fn()
}
function f1()
{
    console.log("Function called")
}
function f2()
{
    console.log("Function called")
}       
function f3()
{
    console.log("Function called")
}
higherOrderFunction(f1)
higherOrderFunction(f2)
higherOrderFunction(f3)

function add(n1,n2)
{
    return n1+n2
}
function mul(n1,n2)
{
    return n1*n2
}
function calculator(n1,n2,fn)
{
    const res=fn(n1,n2)
    console.log(res)
}
calculator(10,20,add)
calculator(10,20,mul)

console.log("Another way of passing function as an argument")
function arithmeticOperation(fn,n1,n2)
{
    const res=fn(n1,n2)
    console.log(res)
}
arithmeticOperation((n1,n2)=>n1+n2,10,20)
arithmeticOperation((n1,n2)=>n1*n2,10,20)