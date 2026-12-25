using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PhoneNumberAnalyzer.Data.Migrations
{
    /// <inheritdoc />
    public partial class UpdatePatternRuleTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Margin",
                table: "PatternRules",
                newName: "ReferenceOffset");

            migrationBuilder.AddColumn<bool>(
                name: "IsValueSetBlacklist",
                table: "PatternRules",
                type: "boolean",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsValueSetBlacklist",
                table: "PatternRules");

            migrationBuilder.RenameColumn(
                name: "ReferenceOffset",
                table: "PatternRules",
                newName: "Margin");
        }
    }
}
