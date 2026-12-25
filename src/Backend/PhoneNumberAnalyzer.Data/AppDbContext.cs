using Microsoft.EntityFrameworkCore;
using PhoneNumberAnalyzer.Data.Entities;
using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<UserAuthProvider> UserAuthProviders => Set<UserAuthProvider>();
    public DbSet<PatternTemplate> PatternTemplates => Set<PatternTemplate>();
    public DbSet<PatternGroup> PatternGroups => Set<PatternGroup>();
    public DbSet<PatternRule> PatternRules => Set<PatternRule>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(t => t.Id);
            entity
                .HasMany(e => e.AuthProviders)
                .WithOne(e => e.User)
                .HasForeignKey(e => e.UserId)
                .IsRequired();
        });

        modelBuilder.Entity<PatternTemplate>(entity =>
        {
            entity.HasKey(t => t.Id);
            entity.Property(t => t.Name).IsRequired().HasMaxLength(200);
            entity.Property(t => t.Score).IsRequired().HasDefaultValue(10);
            entity.Property(t => t.Description).IsRequired().HasMaxLength(500);
            entity.Property(t => t.CreatedAt).IsRequired();

            // user is deleted, per "all their private templates get deleted too".
            entity
                .HasOne(e => e.Owner)
                .WithMany(e => e.PatternTemplates)
                .HasForeignKey(t => t.OwnerId)
                .OnDelete(DeleteBehavior.Cascade)
                .IsRequired(true);

            entity.HasIndex(t => t.OwnerId);

            entity
                .HasMany(e => e.Groups)
                .WithOne(e => e.PatternTemplate)
                .HasForeignKey(e => e.PatternTemplateId)
                .IsRequired();

            entity
                .Navigation(e => e.Groups)
                .HasField("_groups")
                .UsePropertyAccessMode(PropertyAccessMode.Field);

            entity
                .HasMany(e => e.Rules)
                .WithOne(e => e.PatternTemplate)
                .HasForeignKey(e => e.PatternTemplateId)
                .IsRequired();

            entity
                .Navigation(e => e.Rules)
                .HasField("_rules")
                .UsePropertyAccessMode(PropertyAccessMode.Field);
        });

        modelBuilder.Entity<PatternGroup>(entity =>
        {
            entity.HasKey(r => r.Id);
            entity.Property(t => t.Name).IsRequired().HasMaxLength(200);
            // Max group nesting level will be defined in business layer
            entity
                .Property(t => t.MatchMode)
                .IsRequired()
                .HasDefaultValue(PatternGroupMatchMode.All);

            entity
                .HasOne(r => r.PatternTemplate)
                .WithMany(t => t.Groups)
                .HasForeignKey(r => r.PatternTemplateId)
                .OnDelete(DeleteBehavior.Cascade) // deleting a template removes its rule groups
                .IsRequired();

            entity
                .HasOne(r => r.ParentGroup)
                .WithMany(t => t.ChildGroups)
                .HasForeignKey(r => r.ParentId)
                .OnDelete(DeleteBehavior.Cascade) // deleting a group removes its child groups
                .IsRequired(false);

            entity
                .Navigation(e => e.ChildGroups)
                .HasField("_childGroups")
                .UsePropertyAccessMode(PropertyAccessMode.Field);
        });

        modelBuilder.Entity<PatternRule>(entity =>
        {
            entity.HasKey(p => p.Id);
            entity.Property(t => t.Name).IsRequired().HasMaxLength(200);

            entity
                .HasOne(p => p.Group)
                .WithMany(r => r.Rules)
                .HasForeignKey(p => p.GroupId)
                .OnDelete(DeleteBehavior.Cascade) // deleting a group removes its rules
                .IsRequired();

            entity.OwnsMany(
                x => x.NumberSegments,
                ranges =>
                {
                    ranges.WithOwner().HasForeignKey("PatternRuleId");

                    ranges.Property<Guid>("Id");
                    ranges.HasKey("Id");

                    ranges.HasIndex("PatternRuleId", nameof(NumberSegment.StartAt)).IsUnique();
                }
            );

            entity
                .Navigation(x => x.NumberSegments)
                .HasField("_numberSegments")
                .UsePropertyAccessMode(PropertyAccessMode.Field);
        });

        modelBuilder.Entity<RefreshToken>(entity =>
        {
            entity.HasIndex(t => t.Token).IsUnique();
            entity.HasIndex(t => t.UserId);

            entity
                .HasOne(t => t.User)
                .WithMany()
                .HasForeignKey(t => t.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
