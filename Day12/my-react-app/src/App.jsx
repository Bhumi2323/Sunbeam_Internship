import Person from "./person";
import Course from "./course";
function App() {
    return (
        <div>
            <h1>Hello React </h1>
            <hr />
            <Person />
            <hr />
            <Course title="mern" duration={22} fees={23} />
            <Course title="ai" duration={22} fees={2343} />
            <Course title="cse" duration={22} fees={23434} />
            <Course title="js" duration={22} fees={2323} />
        </div>
    )
}
export default App;