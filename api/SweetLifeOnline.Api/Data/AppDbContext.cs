using SweetLifeOnline.Api.Domain;
using Microsoft.EntityFrameworkCore;

namespace SweetLifeOnline.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Character> Characters => Set<Character>();
    public DbSet<CharacterStat> CharacterStats => Set<CharacterStat>();
    public DbSet<Mission> Missions => Set<Mission>();
    public DbSet<InventoryItem> InventoryItems => Set<InventoryItem>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        // Appearance is an owned entity of Character, so it doesn't have its own table
        b.Entity<Character>().OwnsOne(c => c.Appearance);

        // A mission can have a parent mission, but deleting a parent mission doesn't delete its sub-missions
        b.Entity<Mission>()
            .HasOne(m => m.ParentMission)
            .WithMany(m => m.SubMissions)
            .HasForeignKey(m => m.ParentMissionId)
            .OnDelete(DeleteBehavior.Restrict);

        // A character can only have one stat of each type
        b.Entity<CharacterStat>()
            .HasIndex(s => new { s.CharacterId, s.Type })
            .IsUnique();

        // Saving enums as text makes the database more readable
        b.Entity<Mission>().Property(m => m.Status).HasConversion<string>();
        b.Entity<Mission>().Property(m => m.Category).HasConversion<string>();
        b.Entity<Mission>().Property(m => m.Difficulty).HasConversion<string>();
        b.Entity<CharacterStat>().Property(s => s.Type).HasConversion<string>();
        b.Entity<InventoryItem>().Property(i => i.Category).HasConversion<string>();
    }
}