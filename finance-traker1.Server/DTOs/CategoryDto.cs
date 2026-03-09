using finance_traker1.Server.Models;

namespace finance_traker1.Server.DTOs;

public class CategoryDto
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public CategoryType Type { get; set; }

    public decimal MonthlyBudget { get; set; }

    public string Color { get; set; } = string.Empty;
}