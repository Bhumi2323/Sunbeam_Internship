import Course from './course'
import Event from './Event';
function App()
{
  return (//// this is called as react fragemnt
    <>  
     <h1>Hello</h1>
     <p>hello bhumika</p>
     <Course title="mern" duration={56} fees={3400}></Course>
     <Event/>
   </>
  )
}
export default App;