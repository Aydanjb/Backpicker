using Microsoft.AspNetCore.Identity;

namespace Backend.Features.Auth;

public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/auth");

        group.MapIdentityApi<IdentityUser>();
        
        group.MapGet("/me", GetCurrentUser.Handle)
            .RequireAuthorization();
        
        group.MapPost("/logout", Logout.Handle)
            .RequireAuthorization();
    }
}