using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Bson.Serialization.Serializers;
using MongoDB.Driver;
using Sportson_Intranet.Models;
using Sportson_Intranet.Services;
using Sportson_Intranet.Services.Interfaces;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Sportson_Intranet.Extensions;

namespace Sportson_Intranet
{
    public class Program
    {
        public async static Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Services
            builder.Services.AddControllers();
            builder.Services.AddHttpClient();
            builder.Services.AddScoped<ILoginService, LoginService>();
            builder.Services.AddScoped<IJwtService, JwtService>();
            builder.Services.AddScoped<IManualService, ManualService>();
            builder.Services.AddScoped<INewsService, NewsService>();
            builder.Services.AddScoped<IManualService, ManualService>();
            builder.Services.AddScoped<IJiraService, JiraService>();
            builder.Services.AddScoped<IOrderService, OrderService>();
            builder.Services.AddJwtAuthentication(builder.Configuration);
            builder.Services.AddAuthorization();

            // CORS
            //builder.Services.AddCors(options =>
            //{
            //    options.AddPolicy("AllowFrontend", policy =>
            //    {
            //        policy
            //            .WithOrigins("http://localhost:5173")
            //            .AllowAnyHeader()
            //            .AllowAnyMethod();
            //    });
            //});

            var app = builder.Build();

            app.UseRouting();

            //app.UseCors("AllowFrontend");
            app.UseAuthentication();
            app.UseAuthorization();
            app.MapControllers();

            app.UseDefaultFiles();
            app.UseStaticFiles();
            app.MapFallbackToFile("index.html");

            app.Run();
        }
    }
}