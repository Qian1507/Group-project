using System.Threading.Tasks;
using Sportson_Intranet.Models;

namespace Sportson_Intranet.Services.Interfaces;

public interface ILoginService
{
    Task<bool> LoginAsync(string email, string password);
}
