using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using api.Data;
using api.Services;
using api.Services.ContractService;
using api.Models.Entities.Users;
using api.Models.Dtos.Contract;
using api.Models.Dtos.ClientRevenue;
using api.Services.ClientRevenueService;
using api.Services.Interfaces;
using api.Models.Dtos.Primes;
using api.Services.PrimeService;

WebApplicationBuilder? builder = WebApplication.CreateBuilder(args);

//Add db
builder.Services.AddDbContextFactory<ApplicationDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

// Add controller
builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

//Add service
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IEntityService<ContractResponseDto, CreateContractDto, UpdateContractDto>, ContractService>();
builder.Services.AddScoped<IEntityService<ClientRevenueResponseDto, CreateClientRevenueDto, UpdateClientRevenueDto>, ClientRevenueService>();
builder.Services.AddScoped<IEntityService<PrimeResponseDto, CreatePrimeDto, UpdatePrimeDto>, PrimeService>();



//Identity
builder.Services.AddIdentity<User, IdentityRole>()
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddDefaultTokenProviders();



//JWT AUThentification


builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = false,
            ValidateAudience = false, // 👈 Désactive la vérification d'audience
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!)
            ),
        };
    });


WebApplication? app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseExceptionHandler(errorApp =>
{
    errorApp.Run(async context =>
    {
        context.Response.ContentType = "application/json";

        Exception? exception = context.Features.Get<Microsoft.AspNetCore.Diagnostics.IExceptionHandlerFeature>()?.Error;
        context.Response.StatusCode = exception switch
        {
            UnauthorizedAccessException => StatusCodes.Status401Unauthorized,
            InvalidOperationException => StatusCodes.Status400BadRequest,
            KeyNotFoundException => StatusCodes.Status404NotFound,
            _ => StatusCodes.Status500InternalServerError,
        };
        string? message = exception?.Message ?? "Une erreur est survenue.";

        await context.Response.WriteAsync($"{{\"message\": \"{message}\"}}");
    });
});

app.UseCors("AllowAngular");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

await app.RunAsync();
