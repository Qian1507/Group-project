using Login;
using MongoDB.Bson;
using MongoDB.Driver;
using System.Text.Json;

var client = new MongoClient("mongodb+srv://Reader:test123@cluster0.oycxczz.mongodb.net/?appName=Cluster0");
var db = client.GetDatabase("sportson");
var collection = db.GetCollection<BsonDocument>("users");

var docs = await collection
    .Find(Builders<BsonDocument>.Filter.Empty)
    .ToListAsync();

foreach (var doc in docs)
{
    Console.WriteLine(doc);
}

await test();

async Task test()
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
}