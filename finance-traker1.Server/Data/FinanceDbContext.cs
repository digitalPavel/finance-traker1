using Microsoft.EntityFrameworkCore;
using finance_traker1.Server.Models;

namespace finance_traker1.Server.Data;

public class FinanceDbContext: DbContext
{
    // Constructor to pass options(configurations) to the base DbContext
    public FinanceDbContext(DbContextOptions<FinanceDbContext> options) : base(options)
    { }

    // DbSets for the entities(tables)
    public DbSet<Category> Categories { get; set; }
    public DbSet<Transaction> Transactions { get; set; }

    // For fluent API and EF configs
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Category>().HasData(
            new Category
            {
                Id = 1,
                Name = "Groceries",
                Type = CategoryType.Expense,
                MonthlyBudget = 500,
                Color = "#4CAF50"
            },

            new Category
            {
                Id = 2,
                Name = "Rent",
                Type = CategoryType.Expense,
                MonthlyBudget = 1500,
                Color = "#F44336"
            },

            new Category
            {
                Id = 3,
                Name = "Salary",
                Type = CategoryType.Income,
                MonthlyBudget = 0,
                Color = "#2196F3"
            }
        );
    }
}
