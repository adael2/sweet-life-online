using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace SweetLifeOnline.Api.Migrations;

/// <inheritdoc />
public partial class _20261230202009_InitialCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Characters",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                OwnerId = table.Column<string>(type: "text", nullable: false),
                Name = table.Column<string>(type: "text", nullable: false),
                Level = table.Column<int>(type: "integer", nullable: false),
                TotalXp = table.Column<int>(type: "integer", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                Appearance_Body = table.Column<string>(type: "text", nullable: false),
                Appearance_Hair = table.Column<string>(type: "text", nullable: false),
                Appearance_Outfit = table.Column<string>(type: "text", nullable: false),
                Appearance_Accessory = table.Column<string>(type: "text", nullable: false),
                Appearance_SkinColor = table.Column<string>(type: "text", nullable: false),
                Appearance_HairColor = table.Column<string>(type: "text", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Characters", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "CharacterStats",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                CharacterId = table.Column<int>(type: "integer", nullable: false),
                Type = table.Column<string>(type: "text", nullable: false),
                Value = table.Column<int>(type: "integer", nullable: false),
                Xp = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_CharacterStats", x => x.Id);
                table.ForeignKey(
                    name: "FK_CharacterStats_Characters_CharacterId",
                    column: x => x.CharacterId,
                    principalTable: "Characters",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "InventoryItems",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                CharacterId = table.Column<int>(type: "integer", nullable: false),
                Name = table.Column<string>(type: "text", nullable: false),
                Category = table.Column<string>(type: "text", nullable: false),
                Quantity = table.Column<decimal>(type: "numeric", nullable: false),
                Unit = table.Column<string>(type: "text", nullable: false),
                MinQuantity = table.Column<decimal>(type: "numeric", nullable: false),
                ExpiresAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                Barcode = table.Column<string>(type: "text", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_InventoryItems", x => x.Id);
                table.ForeignKey(
                    name: "FK_InventoryItems_Characters_CharacterId",
                    column: x => x.CharacterId,
                    principalTable: "Characters",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "Missions",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                CharacterId = table.Column<int>(type: "integer", nullable: false),
                Title = table.Column<string>(type: "text", nullable: false),
                Description = table.Column<string>(type: "text", nullable: true),
                Category = table.Column<string>(type: "text", nullable: false),
                Difficulty = table.Column<string>(type: "text", nullable: false),
                Status = table.Column<string>(type: "text", nullable: false),
                XpReward = table.Column<int>(type: "integer", nullable: false),
                DueDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                CompletedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                ParentMissionId = table.Column<int>(type: "integer", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Missions", x => x.Id);
                table.ForeignKey(
                    name: "FK_Missions_Characters_CharacterId",
                    column: x => x.CharacterId,
                    principalTable: "Characters",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_Missions_Missions_ParentMissionId",
                    column: x => x.ParentMissionId,
                    principalTable: "Missions",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateIndex(
            name: "IX_CharacterStats_CharacterId_Type",
            table: "CharacterStats",
            columns: new[] { "CharacterId", "Type" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_InventoryItems_CharacterId",
            table: "InventoryItems",
            column: "CharacterId");

        migrationBuilder.CreateIndex(
            name: "IX_Missions_CharacterId",
            table: "Missions",
            column: "CharacterId");

        migrationBuilder.CreateIndex(
            name: "IX_Missions_ParentMissionId",
            table: "Missions",
            column: "ParentMissionId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "CharacterStats");

        migrationBuilder.DropTable(
            name: "InventoryItems");

        migrationBuilder.DropTable(
            name: "Missions");

        migrationBuilder.DropTable(
            name: "Characters");
    }
}
