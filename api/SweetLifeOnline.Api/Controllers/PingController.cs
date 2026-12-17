using Microsoft.AspNetCore.Mvc;

namespace SweetLifeOnline.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PingController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(new { message = "SweetLifeOnline API is running!", utc = DateTime.UtcNow });
}
