using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Driver;

namespace Login
{

    public class User
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string Name { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Address { get; set; } = null!;
        public string Role { get; set; } = null!;
        public bool IsActive { get; set; }


    }
    public class Program
    {


        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            var app = builder.Build();



            app.MapGet("/", () => "Hello World!");

            app.MapPost("/test-user", async () =>
            {
                var client = new MongoClient("mongodb+srv://Writer:1234@cluster0.oycxczz.mongodb.net/?appName=Cluster0");
                var db = client.GetDatabase("sportson");
                var collection = db.GetCollection<User>("users");

                var user = new User
                {
                    Email = "api@test.com",
                    Name = "TEST",
                    Address = "Test address",
                    Role = "Admin",
                    IsActive = true
                };

                await collection.InsertOneAsync(user);

                return Results.Ok(user);
            });

            app.Run();
        }
    }
}
