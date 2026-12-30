using SweetLifeOnline.Api.Domain;

namespace SweetLifeOnline.Api.Dtos;

public static class CharacterMapper
{
    public static CharacterResponse ToResponse(Character c) => new(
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