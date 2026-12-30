namespace SweetLifeOnline.Api.Domain;

// ---------- Enums ----------
public enum StatType
{
    Health = 0,
    Finance = 1,
    Knowledge = 2,
    Social = 3,
    Home = 4        // Connects with the "Inventory".
}

public enum MissionStatus
{
    Active = 0,
    Completed = 1,
    Failed = 2,
    Archived = 3
}

public enum MissionDifficulty
{
    Easy = 1,
    Medium = 2,
    Hard = 3,
    Epic = 4
}

public enum ItemCategory
{
    Cleaning = 0,   // dish soap, floor cleaner
    Hygiene = 1,    // shampoo, toothpaste
    Food = 2,       // rice, milk, eggs
    Other = 3
}

// ---------- Entidades ----------

public class Character
{
    public int Id { get; set; }
    public string OwnerId { get; set; } = default!;   // UserID (identity) the oewner of this character
    public string Name { get; set; } = default!;
    public int Level { get; set; } = 1;
    public int TotalXp { get; set; } = 0;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public CharacterAppearance Appearance { get; set; } = new();
    public List<CharacterStat> Stats { get; set; } = new();
    public List<Mission> Missions { get; set; } = new();
    public List<InventoryItem> Inventory { get; set; } = new();
}

// Save the appearance of the character (body, hair, outfit, colors, etc.)
public class CharacterAppearance
{
    public string Body { get; set; } = "body_01";
    public string Hair { get; set; } = "hair_01";
    public string Outfit { get; set; } = "outfit_01";
    public string Accessory { get; set; } = "none";
    public string SkinColor { get; set; } = "#f1c27d";
    public string HairColor { get; set; } = "#3b2f2f";
}

public class CharacterStat
{
    public int Id { get; set; }
    public int CharacterId { get; set; }
    public Character Character { get; set; } = default!;

    public StatType Type { get; set; }
    public int Value { get; set; } = 1;
    public int Xp { get; set; } = 0;   // XP earned in this stat (used to calculate Value)
}

public class Mission
{
    public int Id { get; set; }
    public int CharacterId { get; set; }
    public Character Character { get; set; } = default!;

    public string Title { get; set; } = default!;
    public string? Description { get; set; }
    public StatType Category { get; set; }
    public MissionDifficulty Difficulty { get; set; } = MissionDifficulty.Medium;
    public MissionStatus Status { get; set; } = MissionStatus.Active;

    public int XpReward { get; set; }                 // Calculated based on difficulty and category (can be overridden)
    public DateTime? DueDate { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? CompletedAt { get; set; }

    // A mission can have sub-missions (like a tree structure). The ParentMissionId is null for top-level missions.
    public int? ParentMissionId { get; set; }
    public Mission? ParentMission { get; set; }
    public List<Mission> SubMissions { get; set; } = new();
}

// TODO: Add InventoryItem entity to manage items in the character's inventory (name, category, quantity, unit, expiration date, etc.)
public class InventoryItem
{
    public int Id { get; set; }
    public int CharacterId { get; set; }
    public Character Character { get; set; } = default!;

    public string Name { get; set; } = default!;
    public ItemCategory Category { get; set; } = ItemCategory.Other;
    public decimal Quantity { get; set; }
    public string Unit { get; set; } = "pza";          // pza, kg, L, ml...
    public decimal MinQuantity { get; set; } = 1;      // Minimum quantity to keep in inventory (for notifications)
    public DateTime? ExpiresAt { get; set; }
    public string? Barcode { get; set; }
}

// ---------- Game Rules ----------

public static class GameRules
{
    // Calculates the level of a character based on total XP. Level 1 starts at 0 XP, Level 2 at 100 XP, Level 3 at 400 XP, etc.
    public static int LevelFromXp(int totalXp) => (int)Math.Floor(Math.Sqrt(totalXp / 100.0)) + 1;

    // Total XP required to reach a specific level. Level 1 requires 0 XP, Level 2 requires 100 XP, Level 3 requires 400 XP, etc.
    public static int XpForLevel(int level) => (level - 1) * (level - 1) * 100;

    public static int XpForDifficulty(MissionDifficulty d) => d switch
    {
        MissionDifficulty.Easy => 10,
        MissionDifficulty.Medium => 30,
        MissionDifficulty.Hard => 75,
        MissionDifficulty.Epic => 200,
        _ => 10
    };

    // Completes the mission, adds XP to the character and the attribute; returns true if the character leveled up
    public static bool CompleteMission(Character c, Mission m)
    {
        if (m.Status != MissionStatus.Active) return false;

        m.Status = MissionStatus.Completed;
        m.CompletedAt = DateTime.UtcNow;

        var previousLevel = c.Level;
        c.TotalXp += m.XpReward;
        c.Level = LevelFromXp(c.TotalXp);

        var stat = c.Stats.FirstOrDefault(s => s.Type == m.Category);
        if (stat is not null)
        {
            stat.Xp += m.XpReward;
            stat.Value = LevelFromXp(stat.Xp);
        }

        return c.Level > previousLevel;
    }

    // Returns the initial stats for a new character (one for each StatType)
    public static List<CharacterStat> InitialStats() =>
        Enum.GetValues<StatType>().Select(t => new CharacterStat { Type = t }).ToList();
}

// ---------- DbContext (example) ----------
// using Microsoft.EntityFrameworkCore;
//
// public class AppDbContext : DbContext
// {
//     public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
//
//     public DbSet<Character> Characters => Set<Character>();
//     public DbSet<CharacterStat> CharacterStats => Set<CharacterStat>();
//     public DbSet<Mission> Missions => Set<Mission>();
//     public DbSet<InventoryItem> InventoryItems => Set<InventoryItem>();
//
//     protected override void OnModelCreating(ModelBuilder b)
//     {
//         b.Entity<Character>().OwnsOne(c => c.Appearance);
//         b.Entity<Mission>()
//             .HasOne(m => m.ParentMission)
//             .WithMany(m => m.SubMissions)
//             .HasForeignKey(m => m.ParentMissionId)
//             .OnDelete(DeleteBehavior.Restrict);
//     }
// }
