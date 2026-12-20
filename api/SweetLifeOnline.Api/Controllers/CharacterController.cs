using SweetLifeOnline.Api.Data;
using SweetLifeOnline.Api.Domain;
using SweetLifeOnline.Api.Dtos;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace SweetLifeOnline.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CharactersController(AppDbContext db) : ControllerBase
{
    // TODO: Implement proper authentication and authorization.
    private const string OwnerId = "local-user";

    [HttpPost]
    public async Task<ActionResult<CharacterResponse>> Create(CreateCharacterRequest req)
    {
        // One character per user.
        if (await db.Characters.AnyAsync(c => c.OwnerId == OwnerId))
            return Conflict(new { message = "Ya tienes un personaje creado." });

        var character = new Character
        {
            OwnerId = OwnerId,
            Name = req.Name.Trim(),
            Appearance = new CharacterAppearance
            {
                Body = req.Appearance.Body,
                Hair = req.Appearance.Hair,
                Outfit = req.Appearance.Outfit,
                Accessory = req.Appearance.Accessory,
                SkinColor = req.Appearance.SkinColor,
                HairColor = req.Appearance.HairColor
            },
            Stats = GameRules.InitialStats()
        };

        db.Characters.Add(character);
        await db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = character.Id }, ToResponse(character));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<CharacterResponse>> GetById(int id)
    {
        var character = await db.Characters
            .AsNoTracking()
            .Include(c => c.Stats)
            .FirstOrDefaultAsync(c => c.Id == id && c.OwnerId == OwnerId);

        return character is null ? NotFound() : ToResponse(character);
    }

    // Show the character of the current user.
    [HttpGet("me")]
    public async Task<ActionResult<CharacterResponse>> GetMine()
    {
        var character = await db.Characters
            .AsNoTracking()
            .Include(c => c.Stats)
            .FirstOrDefaultAsync(c => c.OwnerId == OwnerId);

        return character is null ? NotFound() : ToResponse(character);
    }

    private static CharacterResponse ToResponse(Character c) => new(
        c.Id,
        c.Name,
        c.Level,
        c.TotalXp,
        GameRules.XpForLevel(c.Level),
        GameRules.XpForLevel(c.Level + 1),
        new AppearanceDto
        {
            Body = c.Appearance.Body,
            Hair = c.Appearance.Hair,
            Outfit = c.Appearance.Outfit,
            Accessory = c.Appearance.Accessory,
            SkinColor = c.Appearance.SkinColor,
            HairColor = c.Appearance.HairColor
        },
        c.Stats.OrderBy(s => s.Type).Select(s => new StatDto(s.Type, s.Value, s.Xp)).ToList());
}