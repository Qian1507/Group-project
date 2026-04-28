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
                return BadRequest("Could not find order number");
            }

            var order = await _orderService.GetOrderAsync(orderNumber);

            if (order == null)
            {
                return NotFound("Could not get order");
            }

            return Ok(order);
        }

    }
}
