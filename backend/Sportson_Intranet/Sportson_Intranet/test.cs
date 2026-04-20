using Sportson_Intranet;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Driver;
using System.Text.Json;

public class TestClass
{

    private readonly IConfiguration _configuration;

    public TestClass(IConfiguration configuration)
    {
        _configuration= configuration;
    }
    public async Task<string> testR()
    {
        var client = new MongoClient(_configuration["MongoDb:ConnectionStringR"]);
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

    public async Task<string> testW()
    {
        var client = new MongoClient(_configuration["MongoDb:ConnectionStringW"]);
        var db = client.GetDatabase("sportson");
        var collection = db.GetCollection<User>("users");
        string userName = "BOB1111111";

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

    public async Task<string> testUpDate()
    {
        var client = new MongoClient(_configuration["MongoDb:ConnectionStringW"]);
        var db = client.GetDatabase("sportson");
        var collection = db.GetCollection<User>("users");
        var filter = Builders<User>.Filter.Eq(u => u.Id, "69ccd3389bd8d194e574bb8f");

        var update = Builders<User>.Update
            .Set(u => u.Name, "Lasse123 Bengtsson");

        var result = await collection.UpdateOneAsync(filter, update);

        return $"Matched: {result.MatchedCount}, Modified: {result.ModifiedCount}";
    }
}

public class User
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonElement("name")]
    public string Name { get; set; } = null!;

    [BsonElement("email")]
    public string Email { get; set; } = null!;

    [BsonElement("address")]
    public string Address { get; set; } = null!;

    [BsonElement("role")]
    public string Role { get; set; } = null!;

    [BsonElement("isActive")]
    public bool IsActive { get; set; }


}
