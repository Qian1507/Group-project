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
            builder.Services.AddScoped<ManualService>();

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

            // Middleware pipeline (ORDER MATTERS)

            app.UseRouting(); // ✅ Required for CORS to work properly

            app.UseCors("AllowFrontend"); // ✅ After routing, before endpoints

            // If you add auth later, it should go here:
            // app.UseAuthentication();
            // app.UseAuthorization();

            app.MapControllers(); // ✅ Map API endpoints

            // Static files (frontend)
            app.UseDefaultFiles();
            app.UseStaticFiles();
            app.MapFallbackToFile("index.html");

            app.Run();
        }
    }
}