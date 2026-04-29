using Sportson_Intranet.Models;
using System.Text.Json;

namespace Sportson_Intranet.Mappers
{
    public class OrderMapper
    {

        public static OrderResponse? MapOrder(JsonElement orderData)
        {
            try
            {

            var orderHead = orderData.GetProperty("OrderHead");
            var customer = orderHead.GetProperty("Customer");
            var firstItem = orderData.GetProperty("Items")[0];
            var manufacturer = firstItem.GetProperty("Manufacturer");

                return new OrderResponse
                {
                    OrderNo = orderHead
                    .GetProperty("OrderNo")
                    .GetString(),

                    OrderDate = orderHead
                    .GetProperty("OrderDate")
                    .GetDateTime(),

                    OrderStatusText = orderHead
                    .GetProperty("OrderStatusText")
                    .GetString(),

                    FirstName = customer
                    .GetProperty("FirstName")
                    .GetString(),

                    LastName = customer
                    .GetProperty("LastName")
                    .GetString(),

                    Email = customer
                    .GetProperty("Email")
                    .GetString(),

                    Address = customer
                    .GetProperty("Address")
                    .GetString(),

                    ZipCode = customer
                    .GetProperty("ZipCode")
                    .GetString(),

                    City = customer
                    .GetProperty("City")
                    .GetString(),

                    Phone = customer
                    .GetProperty("Phone")
                    .GetString(),

                    SocialSecNo = customer
                    .GetProperty("SocialSecNo")
                    .GetString(),

                    SocialSecNoVerifyStatus = customer
                    .GetProperty("SocialSecNoVerifyStatus")
                    .GetBoolean(),

                    Company = customer
                    .GetProperty("Company")
                    .GetString(),

                    OrderType = orderHead
                    .GetProperty("OrderType")
                    .GetString(),

                    InvoiceDiscountText = orderHead
                    .GetProperty("InvoiceDiscountText")
                    .GetString(),

                    WaitingForCredit = orderHead
                    .GetProperty("waitingForCredit")
                    .GetBoolean(),

                    TotalAmount = orderHead
                    .GetProperty("TotalAmount")
                    .GetDecimal(),

                    TotalGrossAmount = orderHead
                    .GetProperty("TotalGrossAmount")
                    .GetDecimal(),

                    TotalInvoiceAmount = orderHead
                    .GetProperty("TotalInvoiceAmount")
                    .GetString(),

                    ManufacturerId = manufacturer
                    .GetProperty("ManufacturerId")
                    .GetInt32(),

                    ManufacturerCode = manufacturer
                    .GetProperty("ManufacturerCode")
                    .GetString(),

                    Color = firstItem
                    .GetProperty("Color")
                    .GetString(),

                    Size = firstItem
                    .GetProperty("Size")
                    .GetString(),

                    ImageLink = firstItem
                    .GetProperty("ImageLink")
                    .GetString(),

                };

            }
            catch
            {
                return null;
            }
        }
    }
}
