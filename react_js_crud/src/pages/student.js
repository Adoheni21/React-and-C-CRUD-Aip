import React, { useState,useEffect } from 'react';
import "../router/App.css"
import axios from 'axios';
import { Link } from "react-router-dom";



function Student(){

    const [loding, setLoding] = useState(true);
    const [student, setStudents] = useState([]);
    
    const deleteStudent = (e ,id)=>{
      e.preventDefault();
      const thisClicked = e.currentTarget
      thisClicked.innerText = "Deleting...";

      axios.delete(`https://localhost:44352/api/Student/${id}`) // Ensure this matches backend URL
          .then(res => {
            
            thisClicked.closest("tr").remove();
            // setStudent(res.data)
            setLoding(false)
          })

    }

    useEffect(() => {
      axios.get("https://localhost:44352/api/Student") // Ensure this matches backend URL
        .then(res => {
          console.log(res)
          setStudents(res.data)
          setLoding(false)
        })
    }, []);
    
    if(loding)
    {
      return(
        <div>
           Loding....
        </div> 
      )      
    }
    var studentDetails = "";
    studentDetails = student.map((item, index) => {
        return(
          <tr key={index}>
              <td> 
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.course}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>{item.actions}</td>
                  <td>  
                    <Link to={`/Student/${item.id}/edit`} className="edit-btn">
                      Edit
                    </Link> 
                  </td>
                  <td>
                     <button type='button' onClick={(e) => deleteStudent(e, item.id)} className="delete-btn">Delete</button> 
                  </td>   
              </td>
          </tr>
       )
    }); 
        
    return( 
      <div className="container">
        <h1>Student Management</h1>
        <div className="table-responsive">
          <table className="student-table">
            <thead>
              <tr>
                <tr>Student List
                <Link to="/Student/Create" className="edit-btn">
                    Add Student
                </Link>
                </tr>
              </tr>
            </thead>
          </table>
           
        </div>
        <div className="table-responsive">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Course</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {studentDetails}  
            </tbody>
          </table>
        </div>
      </div>
    )
} 
export default Student;