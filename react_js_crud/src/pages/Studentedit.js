import { useState,useEffect } from "react";
import { Link, useParams,useNavigate } from "react-router-dom";

import axios from "axios";


function Studentedit(){

    let {id} = useParams() 
    const navigate = useNavigate();
    const [loding, setLoding] = useState(true);
    const [student, setStudent] = useState({ 
    });

    useEffect(() => {
        axios.get(`https://localhost:44352/api/Student/${id}`) // Ensure this matches backend URL
          .then(res => {
            console.log(res)
            setStudent(res.data)
            setLoding(false)
          })
      }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({
      ...student,
      [name]: value
    });
  };

  const updateStudent = async (e) => {
    e.preventDefault();
    const data ={
        name:student.name,
        course: student.course,
        email:student.email,     
        phone: student.phone,
        actions: student.actions

    }
    
    try {
      
      const response = await axios.put(`https://localhost:44352/api/student/${id}`, data);
        
        navigate("/Student")
        alert('Student saved')
      console.log('Student saved:', response.data);
    } catch (error) {
      console.error('Error saving student:', error.response ? error.response.data : error.message);
    }
  };
    

  return (
    <form onSubmit={updateStudent}>
      <div><Link to="/Student">Back</Link></div>
      <div>
        <label>Name</label>
        <input type="text" name="name" value={student.name} onChange={handleChange} />
      </div>
      <div>
        <label>Course</label>
        <input type="text" name="course" value={student.course} onChange={handleChange} />
      </div>
      <div>
        <label>email</label>
        <input type="text" name="email" value={student.email} onChange={handleChange} />
      </div>
      <div>
        <label>Phone</label>
        <input type="number" name="phone" value={student.phone} onChange={handleChange} />
      </div>
      <div>
        <label>Actions</label>
        <input type="text" name="actions" value={student.actions} onChange={handleChange} />
      </div>
      <button type="submit">Save Student</button>
    </form>
  );
}
export default Studentedit

 