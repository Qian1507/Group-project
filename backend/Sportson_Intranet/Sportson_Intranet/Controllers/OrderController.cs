using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Sportson_Intranet.Services.Interfaces;

namespace Sportson_Intranet.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderController : ControllerBase
    {
        private readonly IOrderService _orderService;

        public OrderController(IOrderService orderService)
        {
            _orderService = orderService;
        }

        [HttpGet("{orderNumber}")]
        public async Task<IActionResult> GetOrder(string orderNumber)
        {
            if (string.IsNullOrWhiteSpace(orderNumber))
            {
                return BadRequest("Order number is required");
            }

            try
            {
                var order = await _orderService.GetOrderAsync(orderNumber);

                if (order == null)
                {
                    return NotFound("Could not find order");
                }

                return Ok(order);
            }
            catch (InvalidOperationException ex)
            {
                return StatusCode(500, ex.Message);
            }
            catch (HttpRequestException)
            {
                return StatusCode(502, "Could not get order from external API");
            }
        }

    }
}
