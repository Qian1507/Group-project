using Sportson_Intranet.Models;
using Sportson_Intranet.Models.Shared;

namespace Sportson_Intranet.Services.Interfaces
{
    public interface INewsService
    {
        Task<PagedResult<NewsItem>> GetNewsAsync(int page, int pageSize, string? department);
        Task<List<string>> GetDepartmentsAsync();
    }
}
