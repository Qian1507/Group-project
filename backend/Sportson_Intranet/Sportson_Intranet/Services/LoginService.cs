using MongoDB.Bson;
using MongoDB.Driver;
using Sportson_Intranet.Models;
using Sportson_Intranet.Services.Interfaces;

namespace Sportson_Intranet.Services
{
    public class LoginService : ILoginService
    {
        private readonly IMongoCollection<BsonDocument> _users;

        public LoginService()
        {
            var client = new MongoClient("mongodb+srv://Reader:test123@cluster0.oycxczz.mongodb.net/?appName=Cluster0e");
            var db = client.GetDatabase("sportson");
            _users = db.GetCollection<BsonDocument>("users");
        }

        public async Task<BsonDocument?> LoginAsync(string email, string password)
        {
            var filter = Builders<BsonDocument>.Filter.And(
                Builders<BsonDocument>.Filter.Eq("email", email),
                Builders<BsonDocument>.Filter.Eq("password", password)
            );

            var user = await _users.Find(filter).FirstOrDefaultAsync();

            return user;
        }
    }
}