using MongoDB.Bson;

namespace Sportson_Intranet.Services.Interfaces
{
    public interface IManualService
    {
        Task<List<BsonDocument>> GetAllAsync();

        Task<BsonDocument> GetOneAsync(string url);
    }
}
