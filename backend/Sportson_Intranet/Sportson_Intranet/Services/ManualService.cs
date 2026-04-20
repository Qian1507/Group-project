using MongoDB.Bson;
using MongoDB.Driver;
using Sportson_Intranet.Models;
using Sportson_Intranet.Services.Interfaces;


namespace Sportson_Intranet.Services
{
    public class ManualService : IManualService
    {
        private readonly IMongoCollection<BsonDocument> _manuals;

        public ManualService(IConfiguration configuration)
        {
            var client = new MongoClient(configuration["MongoDb:ConnectionStringR"]);
            var db = client.GetDatabase("sportson");
            _manuals = db.GetCollection<BsonDocument>("manuals");


        }

        public async Task<List<BsonDocument>> GetAllAsync()
        {
            return await _manuals.Find(_ => true).ToListAsync();
        }

        public async Task<BsonDocument> GetOneAsync(string url)
        {
            return await _manuals
                .Find(Builders<BsonDocument>.Filter.Eq("url", url))
                .FirstOrDefaultAsync();
        }



    }


    
}
