import { useAppContext } from "../context/AppContext";

export default function DashboardPage() {
    const { transactions, categories, loading } = useAppContext();

    if (loading) return <p>Loading dashboard...</p>;

    const incomeCategories = categories
        .filter((c) => c.type === "Income")
        .map((c) => c.id);

    const expenseCategories = categories
        .filter((c) => c.type === "Expense")
        .map((c) => c.id);

    const totalIncome = transactions
        .filter((t) => incomeCategories.includes(t.categoryId))
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
        .filter((t) => expenseCategories.includes(t.categoryId))
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    const recentTransactions = [...transactions]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);

    function getCategoryName(categoryId: number) {
        const category = categories.find((c) => c.id === categoryId);
        return category ? category.name : "Unknown";
    }

    return (
        <main>
            <h1 className="page-title">Finance Dashboard</h1>

            <div className="dashboard-cards">
                <div className="card">
                    <h3>Total Income</h3>
                    <div className="card-value card-income">${totalIncome}</div>
                </div>

                <div className="card">
                    <h3>Total Expenses</h3>
                    <div className="card-value card-expense">${totalExpenses}</div>
                </div>

                <div className="card">
                    <h3>Balance</h3>
                    <div
                        className={`card-value ${balance >= 0 ? "card-balance-positive" : "card-balance-negative"
                            }`}
                    >
                        ${balance}
                    </div>
                </div>
            </div>

            <h2 className="section-title">Recent Transactions</h2>

            <div className="content-card">
                {recentTransactions.length === 0 ? (
                    <p className="empty-text">No recent transactions.</p>
                ) : (
                    <ul className="list">
                        {recentTransactions.map((t) => {
                            const category = categories.find((c) => c.id === t.categoryId);
                            const isIncome = category?.type === "Income";

                            return (
                                <li key={t.id} className="list-item">
                                    <div className="list-item-main">
                                        <span className={isIncome ? "badge-income" : "badge-expense"}>
                                            {isIncome ? "▲" : "▼"}
                                        </span>

                                        <strong>{t.merchant}</strong>

                                        <span className={isIncome ? "badge-income" : "badge-expense"}>
                                            ${t.amount}
                                        </span>

                                        <span>— {new Date(t.date).toLocaleDateString()}</span>
                                        <span>— Category: {getCategoryName(t.categoryId)}</span>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </main>
    );
}