import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";


function StudentCreate(){
 
    const navigate = useNavigate();
    const [student, setStudent] = useState({
      name: '',
      course:'',
      email:'',     
      phone: '',
      actions:''
    });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({
      ...student,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      
      const response = await axios.post('https://localhost:44352/api/student', student);

        alert('Student saved')
        navigate("/Student")
      console.log('Student saved:', response.data);
    } catch (error) {
      // alert('Henok')
      // console.error('Error saving student:', error.response ? error.response.data : error.message);
    }
  };
    

  return (
    <form onSubmit={handleSubmit}>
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
export default StudentCreate

 