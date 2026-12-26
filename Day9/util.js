function success(data)
{
    return {status:"success",data}
}
function error(data)
{
    return {status:"error",data}
}
module.exports={success,error}