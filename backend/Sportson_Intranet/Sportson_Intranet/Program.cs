using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Driver;
using Sportson_Intranet.Models;



namespace Sportson_Intranet
{
    public class Program
    {
        public async static Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);


            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowFrontend",
                    policy =>
                    {
                        policy.WithOrigins("http://localhost:5173")
                              .AllowAnyHeader()
                              .AllowAnyMethod();
                    });
            });

            builder.Services.AddControllers();

            var app = builder.Build();


            app.UseCors("AllowFrontend");
            app.MapControllers();

            string body = await TestClass.testR();
            //body = body + " " + await TestClass.testW();


            app.MapGet("/", () => body);


            app.Run();
        }
    }
}
