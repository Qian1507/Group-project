using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Driver;

namespace Login
{
    public class Program
    {
        public async static Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

           
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowFrontend",
                    policy =>
                    {
                        policy.WithOrigins("http://localhost:5173")
                              .AllowAnyHeader()
                              .AllowAnyMethod();
                    });
            });

            var app = builder.Build();

           
            app.UseCors("AllowFrontend");

            string body = await TestClass.testR();
            body = body + " " + await TestClass.testW();

            
            app.MapGet("/", () => body);

            
            app.MapPost("/", async (LoginRequest req) =>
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
                        return Results.Ok(new { success = true });
                    }

                    return Results.Ok(new { success = false });
                }
                catch (Exception ex)
                {
                    Console.WriteLine(ex.Message);
                    return Results.StatusCode(500);
                }
            });

            app.Run();
        }
    }

    
    public class LoginRequest
    {
        public string Email { get; set; }
        public string Password { get; set; }
    }
}