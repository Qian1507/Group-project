using Login;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Driver;
using System.Text.Json;

public class TestClass
{
    public static async Task<string> testR()
    {
        var client = new MongoClient("mongodb+srv://Reader:test123@cluster0.oycxczz.mongodb.net/?appName=Cluster0");
        var db = client.GetDatabase("sportson");
        var collection = db.GetCollection<BsonDocument>("users");

        var docs = await collection
            .Find(Builders<BsonDocument>.Filter.Empty)
            .ToListAsync();
        string users = "";

        foreach (var doc in docs)
        {
            users += doc;
        }

        return users;
    }

    public static async Task<string> testW()
    {
        var client = new MongoClient("mongodb+srv://Writer:1234@cluster0.oycxczz.mongodb.net/?appName=Cluster0");
        var db = client.GetDatabase("sportson");
        var collection = db.GetCollection<User>("users");
        string userName = "Test jens 2";

        var user = new User
        {
            Email = "api@test.com",
            Name = userName,
            Address = "Test address",
            Role = "Admin",
            IsActive = true
        };

        await collection.InsertOneAsync(user);

        return $"users added {userName}";
    }
}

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
