using SweetLifeOnline.Api.Data;
using SweetLifeOnline.Api.Domain;
using SweetLifeOnline.Api.Dtos;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace SweetLifeOnline.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MissionsController(AppDbContext db) : ControllerBase
{
    // TODO: Same as CharacterController. Implement proper authentication and authorization.
    private const string OwnerId = "local-user";

    private Task<Character?> GetCharacterAsync() =>
        db.Characters.FirstOrDefaultAsync(c => c.OwnerId == OwnerId);

    private ActionResult NoCharacter() =>
        NotFound(new { message = "Create a character first." });

    // GET /api/missions?status=Active&category=Health&parentId=3
    [HttpGet]
    public async Task<ActionResult<List<MissionResponse>>> List(
        [FromQuery] MissionStatus? status,
        [FromQuery] StatType? category,
        [FromQuery] int? parentId)
    {
        var character = await GetCharacterAsync();
        if (character is null) return NoCharacter();

        var query = db.Missions
            .AsNoTracking()
            .Include(m => m.SubMissions)
            .Where(m => m.CharacterId == character.Id);

        if (status is not null) query = query.Where(m => m.Status == status);
        if (category is not null) query = query.Where(m => m.Category == category);
        if (parentId is not null) query = query.Where(m => m.ParentMissionId == parentId);

        var missions = await query.OrderByDescending(m => m.CreatedAt).ToListAsync();
        return missions.Select(ToResponse).ToList();
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<MissionResponse>> GetById(int id)
    {
        var character = await GetCharacterAsync();
        if (character is null) return NoCharacter();

        var mission = await db.Missions
            .AsNoTracking()
            .Include(m => m.SubMissions)
            .FirstOrDefaultAsync(m => m.Id == id && m.CharacterId == character.Id);

        return mission is null ? NotFound() : ToResponse(mission);
    }

    [HttpPost]
    public async Task<ActionResult<MissionResponse>> Create(CreateMissionRequest req)
    {
        var character = await GetCharacterAsync();
        if (character is null) return NoCharacter();

        if (req.ParentMissionId is not null)
        {
            var parent = await db.Missions.FirstOrDefaultAsync(
                m => m.Id == req.ParentMissionId && m.CharacterId == character.Id);

            if (parent is null)
                return BadRequest(new { message = "The parent mission does not exists." });
            if (parent.ParentMissionId is not null)
                return BadRequest(new { message = "A submission cannot have submissions." });
            if (parent.Status != MissionStatus.Active)
                return BadRequest(new { message = "You can only add steps in an active mission." });
        }

        var mission = new Mission
        {
            CharacterId = character.Id,
            Title = req.Title.Trim(),
            Description = req.Description?.Trim(),
            Category = req.Category,
            Difficulty = req.Difficulty,
            XpReward = GameRules.XpForDifficulty(req.Difficulty),
            DueDate = req.DueDate,
            ParentMissionId = req.ParentMissionId
        };

        db.Missions.Add(mission);
        await db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = mission.Id }, ToResponse(mission));
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<MissionResponse>> Update(int id, UpdateMissionRequest req)
    {
        var character = await GetCharacterAsync();
        if (character is null) return NoCharacter();

        var mission = await db.Missions
            .Include(m => m.SubMissions)
            .FirstOrDefaultAsync(m => m.Id == id && m.CharacterId == character.Id);

        if (mission is null) return NotFound();
        if (mission.Status != MissionStatus.Active)
            return Conflict(new { message = "You can only edit active missions." });

        mission.Title = req.Title.Trim();
        mission.Description = req.Description?.Trim();
        mission.Category = req.Category;
        mission.Difficulty = req.Difficulty;
        mission.XpReward = GameRules.XpForDifficulty(req.Difficulty);
        mission.DueDate = req.DueDate;

        await db.SaveChangesAsync();
        return ToResponse(mission);
    }

    [HttpPost("{id:int}/complete")]
    public async Task<ActionResult<CompleteMissionResponse>> Complete(int id)
    {
        // With tracking and attributes: GameRules.CompleteMission modify both
        var character = await db.Characters
            .Include(c => c.Stats)
            .FirstOrDefaultAsync(c => c.OwnerId == OwnerId);
        if (character is null) return NoCharacter();

        var mission = await db.Missions
            .Include(m => m.SubMissions)
            .FirstOrDefaultAsync(m => m.Id == id && m.CharacterId == character.Id);
        if (mission is null) return NotFound();

        if (mission.Status != MissionStatus.Active)
            return Conflict(new { message = "This mission is not active anymore." });

        if (mission.SubMissions.Any(s => s.Status == MissionStatus.Active))
            return Conflict(new { message = "First, finish all the step for this missions." });

        var leveledUp = GameRules.CompleteMission(character, mission);
        await db.SaveChangesAsync();

        return Ok(new CompleteMissionResponse(
            ToResponse(mission),
            CharacterMapper.ToResponse(character),
            mission.XpReward,
            leveledUp,
            character.Level));
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var character = await GetCharacterAsync();
        if (character is null) return NoCharacter();

        var mission = await db.Missions
            .Include(m => m.SubMissions)
            .FirstOrDefaultAsync(m => m.Id == id && m.CharacterId == character.Id);

        if (mission is null) return NotFound();

        // The relationship parent/child is Restrict, so we erase the steps with the goal.
        db.Missions.RemoveRange(mission.SubMissions);
        db.Missions.Remove(mission);
        await db.SaveChangesAsync();

        return NoContent();
    }

    private static MissionResponse ToResponse(Mission m) => new(
        m.Id,
        m.Title,
        m.Description,
        m.Category,
        m.Difficulty,
        m.Status,
        m.XpReward,
        m.DueDate,
        m.CreatedAt,
        m.CompletedAt,
        m.ParentMissionId,
        m.SubMissions.Count,
        m.SubMissions.Count(s => s.Status == MissionStatus.Completed));
}