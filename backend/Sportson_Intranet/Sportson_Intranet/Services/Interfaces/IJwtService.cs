using MongoDB.Bson;

namespace Sportson_Intranet.Services.Interfaces;

public interface IJwtService
{
    string GenerateToken(BsonDocument user);
}
