import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTransactionById } from "../api/transactionsApi";
import { getCategories } from "../api/categoriesApi";
import type { Transaction } from "../types/transaction";
import type { Category } from "../types/category";

export default function TransactionDetailPage() {
    const { id } = useParams();

    const [transaction, setTransaction] = useState<Transaction | null>(null);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadData() {
            try {
                const [transactionData, categoriesData] = await Promise.all([
                    getTransactionById(Number(id)),
                    getCategories(),
                ]);

                setTransaction(transactionData);
                setCategories(categoriesData);
            } catch {
                setError("Failed to load transaction.");
            } finally {
                setIsLoading(false);
            }
        }

        loadData();
    }, [id]);

    function getCategoryName(categoryId: number) {
        const category = categories.find((c) => c.id === categoryId);
        return category ? category.name : "Unknown";
    }

    if (isLoading) return <p>Loading transaction...</p>;
    if (error) return <p className="error-text">{error}</p>;
    if (!transaction) return <p className="empty-text">Transaction not found</p>;

    return (
        <main>
            <h1 className="page-title">Transaction Details</h1>

            <div className="details-card">
                <p><strong>Merchant:</strong> {transaction.merchant}</p>
                <p><strong>Amount:</strong> ${transaction.amount}</p>
                <p><strong>Date:</strong> {new Date(transaction.date).toLocaleDateString()}</p>
                <p><strong>Description:</strong> {transaction.description}</p>
                <p><strong>Category:</strong> {getCategoryName(transaction.categoryId)}</p>
            </div>
        </main>
    );
}