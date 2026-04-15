using MongoDB.Bson;
using MongoDB.Driver;
using Sportson_Intranet.Models;
using Sportson_Intranet.Services.Interfaces;

namespace Sportson_Intranet.Services
{
    public class NewsService : INewsService
    {
        private readonly IMongoCollection<NewsItem> _news;

        public NewsService(IConfiguration configuration)
        {
            var client = new MongoClient(configuration["MongoDb:ConnectionStringR"]);
            var db = client.GetDatabase("sportson");
            _news = db.GetCollection<NewsItem>("news");
        }

        public async Task<List<NewsItem>> GetNewsAsync()
            {
            
            var newsItems = await _news
                .Find(Builders<NewsItem>.Filter.Empty)
                .ToListAsync();

            return newsItems;
            }

    }
}
