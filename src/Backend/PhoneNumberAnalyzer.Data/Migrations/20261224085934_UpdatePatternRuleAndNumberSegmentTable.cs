using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PhoneNumberAnalyzer.Data.Migrations
{
    /// <inheritdoc />
    public partial class UpdatePatternRuleAndNumberSegmentTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsValueSetBlacklist",
                table: "PatternRules");

            migrationBuilder.RenameColumn(
                name: "Type",
                table: "PatternRules",
                newName: "Offset");

            migrationBuilder.RenameColumn(
                name: "ReferenceOffset",
                table: "PatternRules",
                newName: "ComparisonTarget");

            migrationBuilder.RenameColumn(
                name: "IsReference",
                table: "NumberSegment",
                newName: "IsTarget");

            migrationBuilder.AddColumn<int>(
                name: "ComparisonOperator",
                table: "PatternRules",
                type: "integer",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ComparisonOperator",
                table: "PatternRules");

            migrationBuilder.RenameColumn(
                name: "Offset",
                table: "PatternRules",
                newName: "Type");

            migrationBuilder.RenameColumn(
                name: "ComparisonTarget",
                table: "PatternRules",
                newName: "ReferenceOffset");

            migrationBuilder.RenameColumn(
                name: "IsTarget",
                table: "NumberSegment",
                newName: "IsReference");

            migrationBuilder.AddColumn<bool>(
                name: "IsValueSetBlacklist",
                table: "PatternRules",
                type: "boolean",
                nullable: false,
                defaultValue: false);
        }
    }
}
