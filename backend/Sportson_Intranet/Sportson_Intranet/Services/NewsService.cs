using MongoDB.Bson;
using MongoDB.Driver;
using Sportson_Intranet.Models;
using Sportson_Intranet.Models.Shared;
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

        public async Task<PagedResult<NewsItem>> GetNewsAsync(int page, int pageSize, string? department)
            {

            if (page < 1) page = 1;

            if (pageSize < 1) pageSize = 5;

            if (pageSize > 50) pageSize = 50;

            var filter = Builders<NewsItem>.Filter.Empty;

            if (!string.IsNullOrWhiteSpace(department))
            {
                filter = Builders<NewsItem>.Filter.Eq(n => n.Department, department);
            }

            var totalCount = await _news.CountDocumentsAsync(filter);

            var newsItems = await _news
                .Find(filter)
                .SortByDescending(n => n.Date)
                .Skip((page -1) * pageSize)
                .Limit(pageSize)
                .ToListAsync();

            var totalPages = (int)Math.Ceiling(totalCount / (double)pageSize);

            return new PagedResult<NewsItem>
            {
                Items = newsItems,
                Page = page,
                PageSize = pageSize,
                TotalCount = totalCount,
                TotalPages = totalPages,
                HasNextPage = page < totalPages,
                HasPreviousPage = page > 1
            };
            }

        public async Task<List<string>> GetDepartmentsAsync()
        {
            var departments = await _news
                .Distinct<string>("department", FilterDefinition<NewsItem>.Empty)
                .ToListAsync();

            return departments;
        }

    }
}
