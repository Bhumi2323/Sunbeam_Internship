
function Course({ title, duration, fees })
{
    const divstyle={
        border:"10 px solid black",
        backgroundColor:"red",
        padding:"5px",
        margin:"30px"
    }

    return (
        <div style={divstyle}>
            <p>this is course component</p>
            <h3>Title: {title}</h3>
            <h3>Duration: {duration}</h3>
            <h3>Fees: {fees}</h3>
        </div>
    )
}

export default Course;
