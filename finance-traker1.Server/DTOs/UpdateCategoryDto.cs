using finance_traker1.Server.Models;

public class UpdateCategoryDto
{
    public string Name { get; set; } = string.Empty;

    public CategoryType Type { get; set; }

    public decimal MonthlyBudget { get; set; }

    public string Color { get; set; } = string.Empty;
}