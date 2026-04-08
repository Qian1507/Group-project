using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Driver;

namespace Login
{
    public class Program
    {


        public async static Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            var app = builder.Build();
            string body =  await TestClass.testR();

            // For Update only
            //string body = await TestClass.testUpDate();
            //body = body + " " + await TestClass.testUpDate();

            body = body + " " + await TestClass.testW();

            app.MapGet("/", () => body);

            app.Run();
        }
    }
}
