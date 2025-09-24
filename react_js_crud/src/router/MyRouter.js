import { Routes, Route } from "react-router-dom"; 

import Home from "../pages/Home";
import Contact from "../pages/Contact";
import About from "../pages/About";
import Student from "../pages/student";
import StudentCreate from '../pages/StudentCreate';
import Studentedit from "../pages/Studentedit";
 
function MyRouter(){

    return(       
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about-us" element={<About/>}/>
            <Route path="/contact-us" element={<Contact/>}/>
            <Route path="/Student" element={<Student/>}/>
            <Route path="/Student/Create" element={<StudentCreate/>}/>
            <Route path="/Student/:id/edit" element={<Studentedit/>}/>
           
        </Routes> 
    )
}
export default MyRouter