using finance_traker1.Server.Models;
using System.ComponentModel.DataAnnotations;

namespace finance_traker1.Server.DTOs;

public class CreateCategoryDto
{
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required]
    public CategoryType Type { get; set; }

    [Range(0, 100000)]
    public decimal MonthlyBudget { get; set; }

    [Required]
    public string Color { get; set; } = string.Empty;
}