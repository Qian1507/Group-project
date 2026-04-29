namespace Sportson_Intranet.Models
{
    public class OrderResponse
    {
        public string? OrderNo { get; set; }
        public DateTime? OrderDate { get; set; }
        public string? OrderStatusText { get; set; }
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? Email { get; set; }
        public string? Address { get; set; }
        public string? ZipCode { get; set; }
        public string? City { get; set; }
        public string? Phone { get; set; }
        public string? SocialSecNo { get; set; }
        public bool? SocialSecNoVerifyStatus { get; set; }
        public string? Company { get; set; }
        public string? OrderType { get; set; }
        public string? InvoiceDiscountText { get; set; }
        public bool? WaitingForCredit { get; set; }
        public decimal? TotalAmount { get; set; } 
        public decimal? TotalGrossAmount { get; set; }
        public string? TotalInvoiceAmount { get; set; }
        public int? ManufacturerId { get; set; }
        public string? ManufacturerCode { get; set; }
        public string? Color { get; set; }
        public string? Size { get; set; }
        public string? ImageLink { get; set; }

    }
}
