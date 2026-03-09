using System.Text.Json.Serialization;

namespace finance_traker1.Server.Models;

public enum CategoryType
{
    Income,
    Expense
}

public class Category
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public CategoryType Type { get; set; }
    public string Color { get; set; } = string.Empty;
    public decimal MonthlyBudget { get; set; }

    [JsonIgnore]
    public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
}
