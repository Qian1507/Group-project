using System.Text.Json.Serialization;

namespace Sportson_Intranet.Models
{
    public class GetPdfRequest
    {
        [JsonPropertyName("url")]
        public string Url { get; set; } = string.Empty;
    }
}