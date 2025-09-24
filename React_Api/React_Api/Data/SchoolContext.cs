using Microsoft.EntityFrameworkCore;
using React_Api.Model;

namespace React_Api.Data
{
    public class SchoolContext : DbContext
    {
        public DbSet<Student> Students { get; set; }

        public SchoolContext(DbContextOptions options) : base(options)
        {

        }
    }
}
