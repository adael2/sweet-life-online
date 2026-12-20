using System.ComponentModel.DataAnnotations;
using SweetLifeOnline.Api.Domain;

namespace SweetLifeOnline.Api.Dtos;

public class AppearanceDto
{
    [Required, StringLength(40)] public string Body { get; set; } = "body_01";
    [Required, StringLength(40)] public string Hair { get; set; } = "hair_01";
    [Required, StringLength(40)] public string Outfit { get; set; } = "outfit_01";
    [Required, StringLength(40)] public string Accessory { get; set; } = "none";

    [Required, RegularExpression("^#[0-9a-fA-F]{6}$", ErrorMessage = "Use an hex color, e.g., #f1c27d")]
    public string SkinColor { get; set; } = "#f1c27d";

    [Required, RegularExpression("^#[0-9a-fA-F]{6}$", ErrorMessage = "Use an hex color, e.g., #3b2f2f")]
    public string HairColor { get; set; } = "#3b2f2f";
}

public class CreateCharacterRequest
{
    [Required, StringLength(30, MinimumLength = 2)]
    public string Name { get; set; } = default!;

    [Required]
    public AppearanceDto Appearance { get; set; } = new();
}

public record StatDto(StatType Type, int Value, int Xp);

public record CharacterResponse(
    int Id,
    string Name,
    int Level,
    int TotalXp,
    int XpForCurrentLevel,
    int XpForNextLevel,
    AppearanceDto Appearance,
    List<StatDto> Stats);