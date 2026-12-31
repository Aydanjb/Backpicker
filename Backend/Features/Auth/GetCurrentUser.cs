using System.Security.Claims;

namespace Backend.Features.Auth;

public static class GetCurrentUser
{
    public static IResult Handle(ClaimsPrincipal principal)
    {
        var email = principal.FindFirstValue(ClaimTypes.Email);
        if (email is null) return Results.Unauthorized();
        
        return Results.Ok(new CurrentUserDto(email));
    }    
}

public record CurrentUserDto
(
    string Email
);