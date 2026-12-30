import apple from './assets/apple.jpeg'
function Person()
{
    const name="bhumika"
    const age=20
    const address="kadegaon"
    return (
    <div>
        <h1>Person component</h1>
        <h3>Name :{name}</h3>
        <h3>Age:{age}</h3>
        <h3>Address:{address}</h3>
        <img src={apple} alt="" />
    </div>
    )
}
export default Person;