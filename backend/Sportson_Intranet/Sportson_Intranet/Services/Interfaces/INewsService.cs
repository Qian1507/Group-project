using Sportson_Intranet.Models;

namespace Sportson_Intranet.Services.Interfaces
{
    public interface INewsService
    {
        Task<List<NewsItem>> GetNewsAsync(int page, int pageSize);
    }
}
