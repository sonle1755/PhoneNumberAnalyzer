using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PhoneNumberAnalyzer.Data.Migrations
{
    /// <inheritdoc />
    public partial class UpdatePatternGroupsColumn : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "MatchingOperator",
                table: "PatternGroups",
                newName: "MatchOperator");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "MatchOperator",
                table: "PatternGroups",
                newName: "MatchingOperator");
        }
    }
}
