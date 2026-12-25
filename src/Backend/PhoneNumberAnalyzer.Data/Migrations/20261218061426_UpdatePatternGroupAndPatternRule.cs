using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PhoneNumberAnalyzer.Data.Migrations
{
    /// <inheritdoc />
    public partial class UpdatePatternGroupAndPatternRule : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "PositionRange");

            migrationBuilder.DropColumn(
                name: "Level",
                table: "PatternGroups");

            migrationBuilder.RenameColumn(
                name: "Values",
                table: "PatternRules",
                newName: "ValueSet");

            migrationBuilder.RenameColumn(
                name: "RuleType",
                table: "PatternRules",
                newName: "Type");

            migrationBuilder.RenameColumn(
                name: "MatchOperator",
                table: "PatternGroups",
                newName: "MatchMode");

            migrationBuilder.AddColumn<DateTimeOffset>(
                name: "CreatedAt",
                table: "PatternTemplates",
                type: "timestamp with time zone",
                nullable: false,
                defaultValue: new DateTimeOffset(new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)));

            migrationBuilder.CreateTable(
                name: "NumberSegment",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    StartAt = table.Column<int>(type: "integer", nullable: false),
                    Length = table.Column<int>(type: "integer", nullable: false),
                    IsReference = table.Column<bool>(type: "boolean", nullable: false),
                    PatternRuleId = table.Column<Guid>(type: "uuid", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_NumberSegment", x => x.Id);
                    table.ForeignKey(
                        name: "FK_NumberSegment_PatternRules_PatternRuleId",
                        column: x => x.PatternRuleId,
                        principalTable: "PatternRules",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_NumberSegment_PatternRuleId_StartAt",
                table: "NumberSegment",
                columns: new[] { "PatternRuleId", "StartAt" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "NumberSegment");

            migrationBuilder.DropColumn(
                name: "CreatedAt",
                table: "PatternTemplates");

            migrationBuilder.RenameColumn(
                name: "ValueSet",
                table: "PatternRules",
                newName: "Values");

            migrationBuilder.RenameColumn(
                name: "Type",
                table: "PatternRules",
                newName: "RuleType");

            migrationBuilder.RenameColumn(
                name: "MatchMode",
                table: "PatternGroups",
                newName: "MatchOperator");

            migrationBuilder.AddColumn<int>(
                name: "Level",
                table: "PatternGroups",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateTable(
                name: "PositionRange",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    IsReference = table.Column<bool>(type: "boolean", nullable: false),
                    Length = table.Column<int>(type: "integer", nullable: false),
                    PatternRuleId = table.Column<Guid>(type: "uuid", nullable: false),
                    StartAt = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PositionRange", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PositionRange_PatternRules_PatternRuleId",
                        column: x => x.PatternRuleId,
                        principalTable: "PatternRules",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_PositionRange_PatternRuleId_StartAt",
                table: "PositionRange",
                columns: new[] { "PatternRuleId", "StartAt" },
                unique: true);
        }
    }
}
