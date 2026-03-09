import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getTransactionById,
    updateTransaction,
} from "../api/transactionsApi";
import { getCategories } from "../api/categoriesApi";
import type { Category } from "../types/category";

export default function EditTransactionPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [merchant, setMerchant] = useState("");
    const [amount, setAmount] = useState(0);
    const [date, setDate] = useState("");
    const [description, setDescription] = useState("");
    const [categoryId, setCategoryId] = useState<number>(0);

    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadData() {
            try {
                const [transaction, categoriesData] = await Promise.all([
                    getTransactionById(Number(id)),
                    getCategories(),
                ]);

                setMerchant(transaction.merchant);
                setAmount(transaction.amount);
                setDate(transaction.date.split("T")[0]);
                setDescription(transaction.description);
                setCategoryId(transaction.categoryId);

                setCategories(categoriesData);
            } catch {
                setError("Failed to load transaction.");
            } finally {
                setIsLoading(false);
            }
        }

        loadData();
    }, [id]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        try {
            await updateTransaction(Number(id), {
                merchant,
                amount,
                date,
                description,
                categoryId,
            });

            navigate("/transactions");
        } catch {
            setError("Failed to update transaction.");
        }
    }

    if (isLoading) return <p>Loading transaction...</p>;
    if (error) return <p className="error-text">{error}</p>;

    return (
        <main>
            <h1 className="page-title">Edit Transaction</h1>

            <div className="form-card">
                <form onSubmit={handleSubmit}>
                    <label>Merchant</label>
                    <input
                        value={merchant}
                        onChange={(e) => setMerchant(e.target.value)}
                        required
                    />

                    <label>Amount</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        required
                    />

                    <label>Date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />

                    <label>Description</label>
                    <input
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <label>Category</label>
                    <select
                        value={categoryId}
                        onChange={(e) => setCategoryId(Number(e.target.value))}
                    >
                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                    </select>

                    <button type="submit">Update Transaction</button>
                </form>
            </div>
        </main>
    );
}