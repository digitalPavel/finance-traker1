import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCategory } from "../api/categoriesApi";
import type { CategoryType } from "../types/category";

export default function CategoryFormPage() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [type, setType] = useState<CategoryType>("Expense");
    const [monthlyBudget, setMonthlyBudget] = useState(0);
    const [color, setColor] = useState("#4CAF50");
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        try {
            await createCategory({
                name,
                type,
                monthlyBudget,
                color,
            });

            navigate("/categories");
        } catch {
            setError("Failed to create category.");
        }
    }

    return (
        <main>
            <h1 className="page-title">Create Category</h1>

            <div className="form-card">
                {error && <p className="error-text">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <label>Name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} required />

                    <label>Type</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value as CategoryType)}
                    >
                        <option value="Expense">Expense</option>
                        <option value="Income">Income</option>
                    </select>

                    <label>Monthly Budget</label>
                    <input
                        type="number"
                        value={monthlyBudget}
                        onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                    />

                    <label>Color</label>
                    <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                    />

                    <button type="submit">Create Category</button>
                </form>
            </div>
        </main>
    );
}