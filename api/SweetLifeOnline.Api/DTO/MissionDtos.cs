using System.ComponentModel.DataAnnotations;
using SweetLifeOnline.Api.Domain;

namespace SweetLifeOnline.Api.Dtos;

public class CreateMissionRequest
{
    [Required, StringLength(100, MinimumLength = 3)]
    public string Title { get; set; } = default!;

    [StringLength(500)]
    public string? Description { get; set; }

    [EnumDataType(typeof(StatType))]
    public StatType Category { get; set; }

    [EnumDataType(typeof(MissionDifficulty))]
    public MissionDifficulty Difficulty { get; set; } = MissionDifficulty.Medium;

    public DateTime? DueDate { get; set; }

    // Si se indica, la mision es un paso de una meta mayor
    public int? ParentMissionId { get; set; }
}

public class UpdateMissionRequest
{
    [Required, StringLength(100, MinimumLength = 3)]
    public string Title { get; set; } = default!;

    [StringLength(500)]
    public string? Description { get; set; }

    [EnumDataType(typeof(StatType))]
    public StatType Category { get; set; }

    [EnumDataType(typeof(MissionDifficulty))]
    public MissionDifficulty Difficulty { get; set; } = MissionDifficulty.Medium;

    public DateTime? DueDate { get; set; }
}

public record MissionResponse(
    int Id,
    string Title,
    string? Description,
    StatType Category,
    MissionDifficulty Difficulty,
    MissionStatus Status,
    int XpReward,
    DateTime? DueDate,
    DateTime CreatedAt,
    DateTime? CompletedAt,
    int? ParentMissionId,
    int SubMissionsTotal,
    int SubMissionsCompleted);

public record CompleteMissionResponse(
    MissionResponse Mission,
    CharacterResponse Character,
    int XpGained,
    bool LeveledUp,
    int NewLevel);