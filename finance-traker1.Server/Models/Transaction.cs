namespace finance_traker1.Server.Models
{
    public class Transaction
    {
        public int Id { get; set; }
        public decimal Amount { get; set; }
        public string Merchant { get; set; } = string.Empty;
        public DateTimeOffset Date { get; set; }
        public string Description { get; set; } = string.Empty;

        public int CategoryId { get; set; }
        // Navigation property
        public Category? Category { get; set; }

    }
}
 