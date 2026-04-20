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

            // Services
            builder.Services.AddControllers();

            builder.Services.AddScoped<ILoginService, LoginService>();
            builder.Services.AddScoped<IJwtService, JwtService>();
            builder.Services.AddScoped<IManualService, ManualService>();
            builder.Services.AddScoped<INewsService, NewsService>();
            builder.Services.AddScoped<IManualService,ManualService>();

            // CORS
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowFrontend", policy =>
                {
                    policy
                        .WithOrigins("http://localhost:5173")
                        .AllowAnyHeader()
                        .AllowAnyMethod();
                });
            });

            var app = builder.Build();

            app.UseRouting(); 

            app.UseCors("AllowFrontend"); 

            app.MapControllers(); 

            app.UseDefaultFiles();
            app.UseStaticFiles();
            app.MapFallbackToFile("index.html");

            app.Run();
        }
    }
}