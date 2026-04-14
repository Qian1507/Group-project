using System.Threading.Tasks;
using Sportson_Intranet.Models;
using MongoDB.Bson;

namespace Sportson_Intranet.Services.Interfaces;

public interface ILoginService
{
    Task<BsonDocument> LoginAsync(string email, string password);
}
