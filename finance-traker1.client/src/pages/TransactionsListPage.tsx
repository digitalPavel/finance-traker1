import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { deleteTransaction } from "../api/transactionsApi";
import { useAppContext } from "../context/AppContext";

type SortOption = "date-desc" | "date-asc" | "amount-desc" | "amount-asc";

export default function TransactionsListPage() {
    const { transactions, categories, loading, refreshData } = useAppContext();

    const [sortBy, setSortBy] = useState<SortOption>("date-desc");

    async function handleDelete(id: number) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if (!confirmed) return;

        try {
            await deleteTransaction(id);

            // refresh global state
            await refreshData();
        } catch {
            alert("Failed to delete transaction.");
        }
    }

    function getCategoryType(categoryId: number) {
        const category = categories.find((c) => c.id === categoryId);
        return category ? category.type : "Expense";
    }

    function getCategoryName(categoryId: number) {
        const category = categories.find((c) => c.id === categoryId);
        return category ? category.name : "Unknown";
    }

    const sortedTransactions = useMemo(() => {
        const copy = [...transactions];

        switch (sortBy) {
            case "date-asc":
                return copy.sort(
                    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
                );

            case "date-desc":
                return copy.sort(
                    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
                );

            case "amount-asc":
                return copy.sort((a, b) => a.amount - b.amount);

            case "amount-desc":
                return copy.sort((a, b) => b.amount - a.amount);

            default:
                return copy;
        }
    }, [transactions, sortBy]);

    if (loading) return <p>Loading transactions...</p>;

    return (
        <main>
            <h1 className="page-title">Transactions</h1>

            <div className="toolbar">
                <Link to="/transactions/new">
                    <button>Create Transaction</button>
                </Link>

                <div>
                    <label htmlFor="transaction-sort">Sort by:</label>

                    <select
                        id="transaction-sort"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                    >
                        <option value="date-desc">Date (Newest first)</option>
                        <option value="date-asc">Date (Oldest first)</option>
                        <option value="amount-desc">Amount (Highest first)</option>
                        <option value="amount-asc">Amount (Lowest first)</option>
                    </select>
                </div>
            </div>

            {sortedTransactions.length === 0 ? (
                <p className="empty-text">No transactions found.</p>
            ) : (
                <ul className="list">
                    {sortedTransactions.map((transaction) => {
                        const categoryType = getCategoryType(transaction.categoryId);
                        const isIncome = categoryType === "Income";

                        return (
                            <li key={transaction.id} className="list-item">
                                <div className="list-item-row">
                                    <div className="list-item-main">
                                        <span className={isIncome ? "badge-income" : "badge-expense"}>
                                            {isIncome ? "▲" : "▼"}
                                        </span>

                                        <strong>{transaction.merchant}</strong>

                                        <span className={isIncome ? "badge-income" : "badge-expense"}>
                                            ${transaction.amount}
                                        </span>

                                        <span>— {new Date(transaction.date).toLocaleDateString()}</span>
                                        <span>— Category: {getCategoryName(transaction.categoryId)}</span>
                                    </div>

                                    <div className="list-item-actions">
                                        <Link to={`/transactions/${transaction.id}`}>View</Link>
                                        <Link to={`/transactions/${transaction.id}/edit`}>Edit</Link>

                                        <button
                                            className="delete-button"
                                            onClick={() => handleDelete(transaction.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </main>
    );
}