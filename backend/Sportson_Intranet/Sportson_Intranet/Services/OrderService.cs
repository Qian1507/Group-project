using System.Net;
using Sportson_Intranet.Mappers;
using Sportson_Intranet.Models;
using Sportson_Intranet.Services.Interfaces;
using System.Net.Http.Headers;
using System.Text.Json;

namespace Sportson_Intranet.Services
{
    public class OrderService : IOrderService
    {
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly IConfiguration _configuration;

        public OrderService(IHttpClientFactory httpClientFactory, IConfiguration configuration)
        {
            _httpClientFactory = httpClientFactory;
            _configuration = configuration;
        }

        private HttpClient? CreateClient()
        {
            var baseUrl = _configuration["OrderCentral:BaseUrl"];


            if (string.IsNullOrWhiteSpace(baseUrl))
            {
                return null;
            }


            var client = _httpClientFactory.CreateClient();
            client.BaseAddress = new Uri(baseUrl);

            return client;

        }

        public async Task<OrderResponse?> GetOrderAsync(string orderNumber)
        {
            try
            {
                var client = CreateClient();


                if (client is null)
                {
                    throw new InvalidOperationException("Order base url missing");
                }
           

                var apiToken = _configuration["OrderCentral:ApiToken"];


                if (string.IsNullOrWhiteSpace(apiToken))
                {
                    throw new InvalidOperationException("Order token missing");
                }


                using var request = new HttpRequestMessage(HttpMethod.Get, orderNumber);

                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", apiToken);

                var response = await client.SendAsync(request);


                if (response.StatusCode == HttpStatusCode.NotFound)
                {
                    return null;
                }


                if (!response.IsSuccessStatusCode)
                {
                    throw new HttpRequestException("External order API request failed");
                }
                

                var json = await response.Content.ReadAsStringAsync();

                using var document = JsonDocument.Parse(json);
                var root = document.RootElement;


                if (root.ValueKind != JsonValueKind.Array || root.GetArrayLength() == 0)
                {
                    return null;
                }


                var orderData = root[0];

                return OrderMapper.MapOrder(orderData);
            }
            catch (JsonException)
            {
                return null;
            }
        }
    }
}
