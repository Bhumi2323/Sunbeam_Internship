import { toast, ToastContainer } from 'react-toastify';
function Event()
{
    function inc()
    {
        toast.success("incerement")
    }
    function dec()
    {
        alert("dec button clicked ")
    }
    function reset()
    {
        alert("reset")
    }
    return <div>
        <h1>counter v1</h1>
        <p>No counter only alerts</p>
        <button className="btn btn-primary m-2" onClick={inc}>Increment</button>
        <button className="btn btn-danger m-2" onClick={dec}>Decrement</button>
        <button className="btn btn-success m-2" onClick={reset}>Reset</button>

    </div>
}
export default Event;