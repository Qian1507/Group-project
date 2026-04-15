using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Bson.Serialization.Serializers;
using MongoDB.Driver;
using Sportson_Intranet.Models;
using Sportson_Intranet.Services;
using Sportson_Intranet.Services.Interfaces;



namespace Sportson_Intranet
{
    public class Program
    {
        public async static Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            //builder.Services.AddCors(options =>
            //{
            //    options.AddPolicy("AllowFrontend",
            //        policy =>
            //        {
            //            policy.WithOrigins("http://localhost:5173")
            //                  .AllowAnyHeader()
            //                  .AllowAnyMethod();
            //        });
            //});

            
            builder.Services.AddControllers();
            builder.Services.AddScoped<ILoginService, LoginService>();
            builder.Services.AddScoped<IJwtService, JwtService>();

            var app = builder.Build();


            app.UseCors("AllowFrontend");
            app.MapControllers();

            //string body = await TestClass.testR();
            //body = body + " " + await TestClass.testW();

            //Gör satt ui serveras av backend
            app.UseDefaultFiles();
            app.UseStaticFiles();
            app.MapFallbackToFile("index.html");


            app.Run();
        }
    }
}
