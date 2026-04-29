using Sportson_Intranet.Models;

namespace Sportson_Intranet.Services.Interfaces
{
    public interface IOrderService
    {
        Task<OrderResponse?> GetOrderAsync(string orderNumber);
    }
}
