namespace finance_traker1.Server.DTOs;

public class TransactionDto
{
    public int Id { get; set; }

    public decimal Amount { get; set; }

    public string Merchant { get; set; } = string.Empty;

    public DateTimeOffset Date { get; set; }

    public string Description { get; set; } = string.Empty;

    public int CategoryId { get; set; }

    public string CategoryName { get; set; } = string.Empty;
}