using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Sportson_Intranet.Models
{
    public class NewsItem
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; }

        [BsonElement("title")]
        public string Title { get; set; }

        [BsonElement("content")]
        public string Content { get; set; }

        [BsonElement("date")]
        public DateTime Date {  get; set; }

        [BsonElement("author")]
        public string Author { get; set; }

        [BsonElement("department")]
        public string Department { get; set; }

        [BsonElement("isRead")]
        public bool IsRead { get; set; }

        [BsonElement("imageUrl")]
        public string? ImageUrl { get; set; }

    }
}
