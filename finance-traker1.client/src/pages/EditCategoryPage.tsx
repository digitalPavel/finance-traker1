import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCategoryById, updateCategory } from "../api/categoriesApi";
import type { CategoryType } from "../types/category";

export default function EditCategoryPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [type, setType] = useState<CategoryType>("Expense");
    const [monthlyBudget, setMonthlyBudget] = useState(0);
    const [color, setColor] = useState("#4CAF50");

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadCategory() {
            const category = await getCategoryById(Number(id));

            setName(category.name);
            setType(category.type);
            setMonthlyBudget(category.monthlyBudget);
            setColor(category.color);

            setIsLoading(false);
        }

        loadCategory();
    }, [id]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        await updateCategory(Number(id), {
            name,
            type,
            monthlyBudget,
            color
        });

        navigate(`/categories/${id}`);
    }

    if (isLoading) return <p>Loading...</p>;

    return (
        <main>
            <h1>Edit Category</h1>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div>
                    <label>Type</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value as CategoryType)}
                    >
                        <option value="Expense">Expense</option>
                        <option value="Income">Income</option>
                    </select>
                </div>

                <div>
                    <label>Monthly Budget</label>
                    <input
                        type="number"
                        value={monthlyBudget}
                        onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                    />
                </div>

                <div>
                    <label>Color</label>
                    <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                    />
                </div>

                <button type="submit">Update Category</button>

            </form>
        </main>
    );
}