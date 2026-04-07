using System.Text.Json;
using MongoDB.Bson;
using MongoDB.Driver;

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