using System.Text.Json.Serialization;

namespace Sportson_Intranet.Models
{
    public class GetPdfRequest
    {
        [JsonPropertyName("brand")]
        public string Brand { get; set; } = string.Empty;
    }
}