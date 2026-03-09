import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTransaction } from "../api/transactionsApi";
import { getCategories } from "../api/categoriesApi";
import type { Category } from "../types/category";

export default function TransactionFormPage() {
    const navigate = useNavigate();

    const [merchant, setMerchant] = useState("");
    const [amount, setAmount] = useState(0);
    const [date, setDate] = useState("");
    const [description, setDescription] = useState("");
    const [categoryId, setCategoryId] = useState<number>(0);
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        async function loadCategories() {
            const data = await getCategories();
            setCategories(data);

            if (data.length > 0) {
                setCategoryId(data[0].id);
            }
        }

        loadCategories();
    }, []);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        await createTransaction({
            merchant,
            amount,
            date,
            description,
            categoryId,
        });

        navigate("/transactions");
    }

    return (
        <main>
            <h1 className="page-title">Create Transaction</h1>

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

                    <button type="submit">Create Transaction</button>
                </form>
            </div>
        </main>
    );
}