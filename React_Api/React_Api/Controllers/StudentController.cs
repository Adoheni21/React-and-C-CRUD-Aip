using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using React_Api.Data;
using React_Api.Model;
using System.Numerics;

namespace React_Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentController : ControllerBase
    {
        private readonly SchoolContext dbContext;
        public StudentController(SchoolContext dbContext)
        {
            this.dbContext = dbContext; 
                
        }

        [HttpGet]
        public IActionResult GetAllStudents()
        {
            var allStudent = dbContext.Students.ToList();
            return Ok(allStudent);
        }

        [HttpGet]
        [Route("{id:int}")]
        public IActionResult GetStudentById(int id)
        {
            var student = dbContext.Students.Find(id);

            if (student is null)
            {
                return NotFound();
            }
            return Ok(student);
        }


        [HttpPost]
        public IActionResult AddStudent(CAddStudentDto addStudentDto)
        {
            var studentEntity = new Student()
            {
                Name = addStudentDto.Name,
                Course = addStudentDto.Course,
                Email = addStudentDto.Email,
                Phone = addStudentDto.Phone,
                Actions = addStudentDto.Actions,
            };
            dbContext.Students.Add(studentEntity);
            dbContext.SaveChanges();
            return Ok(studentEntity);
        }
        [HttpPut]
        [Route("{id:int}")]
        public IActionResult UpdateStudent(int id, CUpdateDto Updatestudent)
        {
            var student = dbContext.Students.Find(id);
            if (student is null)
            {
                return NotFound(); 
            }
            student.Name = Updatestudent.Name;
            student.Course = Updatestudent.Course;
            student.Email = Updatestudent.Email;
            student.Phone = Updatestudent.Phone;
            student.Actions = Updatestudent.Actions;
            dbContext.Students.Update(student);
            dbContext.SaveChanges();
            return Ok(student);
        }

        [HttpDelete]
        [Route("{id:int}")]
        public IActionResult DeleteStudent(int id)
        {
            var studen = dbContext.Students.Find(id);
            if(studen is null)
            {  
                return NotFound(); 
            }
            dbContext.Students.Remove(studen);
            dbContext.SaveChanges();
            return Ok();
        }
    }
}
