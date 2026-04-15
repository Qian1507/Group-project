using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Bson;
using MongoDB.Driver;
using Sportson_Intranet.Models;


// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Sportson_Intranet.Controllers;

[Route("api/[controller]")]
[ApiController]
public class LoginController : ControllerBase
{
    // GET: api/<UsersController>
    [HttpGet]
    public IEnumerable<string> Get()
    {
        return new string[] { "value1", "value2" };
    }

    // GET api/<UsersController>/5
    [HttpGet("{id}")]
    public string Get(int id)
    {
        return "value";
    }

    // POST api/<UsersController>
    [HttpPost]
    public async Task<IActionResult> Post([FromBody] LoginRequest req)
    {
        try
        {
            var client = new MongoClient("mongodb+srv://Reader:test123@cluster0.oycxczz.mongodb.net/?appName=Cluster0e");
            var db = client.GetDatabase("sportson");
            var users = db.GetCollection<BsonDocument>("users");

            var filter = Builders<BsonDocument>.Filter.And(
                Builders<BsonDocument>.Filter.Eq("email", req.Email),
                Builders<BsonDocument>.Filter.Eq("password", req.Password)
            );

            var user = await users.Find(filter).FirstOrDefaultAsync();

            if (user != null)
            {
                return Ok(new { success = true,
                    email = user["email"].AsString,
                    id = user["_id"].ToString(),
                    type_of_user = user["type_of_user"].ToString()
                });
            }

            return Ok(new { success = false });
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
            return StatusCode(500);
        }
    }

    // PUT api/<UsersController>/5
    //[Authorize(Roles = "Admin")]
    //[HttpPut("{id}")]
    //public void Put(int id, [FromBody] string value)
    //{
    //}

    // DELETE api/<UsersController>/5
    //[Authorize(Roles = "Admin")]
    //[HttpDelete("{id}")]
    //public void Delete(int id)
    //{
    //}
}
