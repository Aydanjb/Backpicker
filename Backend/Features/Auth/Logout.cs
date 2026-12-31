using Microsoft.AspNetCore.Identity;

namespace Backend.Features.Auth;

public static class Logout
{
    public static async Task<IResult> Handle(SignInManager<IdentityUser> signInManager)
    {
        await signInManager.SignOutAsync();
        
        return Results.NoContent();
    }    
}