import MyRouter from "./router/MyRouter" 
import "./Navbar/Navbar.css"
import "./Navbar/Navbar.js"
import Navbar from "./Navbar/Navbar.js";

 function App() {
  
  return (
    <div> 
      <Navbar/>
      <MyRouter/> 
    </div>
  );
}

export default App;
