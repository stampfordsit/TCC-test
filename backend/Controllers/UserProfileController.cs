using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class UserProfileController : ControllerBase
{
    private readonly AppDbContext _context;

    public UserProfileController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public IActionResult Create(UserProfile model)
    {
        _context.UserProfiles.Add(model);
        _context.SaveChanges();

        return Ok(new
        {
            id = model.Id,
            message = "save data success"
        });
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        var data = _context.UserProfiles
            .OrderByDescending(x => x.Id)
            .ToList();

        return Ok(data);
    }
}