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

        public async Task<List<NewsItem>> GetNewsAsync(int page, int pageSize)
            {

            if (page < 1) page = 1;
            if (pageSize < 1) pageSize = 5;

            var newsItems = await _news
                .Find(Builders<NewsItem>.Filter.Empty)
                .SortByDescending(n => n.Id)
                .Skip((page -1) * pageSize)
                .Limit(pageSize)
                .ToListAsync();

            return newsItems;
            }

    }
}
