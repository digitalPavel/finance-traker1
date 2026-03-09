import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCategoryById } from "../api/categoriesApi";
import type { Category } from "../types/category";

export default function CategoryDetailPage() {
    const { id } = useParams();
    const [category, setCategory] = useState<Category | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadCategory() {
            try {
                const data = await getCategoryById(Number(id));
                setCategory(data);
            } catch {
                setError("Failed to load category");
            } finally {
                setIsLoading(false);
            }
        }

        loadCategory();
    }, [id]);

    if (isLoading) return <p>Loading category...</p>;
    if (error) return <p className="error-text">{error}</p>;
    if (!category) return <p className="empty-text">Category not found</p>;

    return (
        <main>
            <h1 className="page-title">Category Details</h1>

            <div className="details-card">
                <p><strong>Name:</strong> {category.name}</p>
                <p><strong>Type:</strong> {category.type}</p>
                <p><strong>Budget:</strong> ${category.monthlyBudget}</p>
                <p>
                    <strong>Color:</strong>
                    <span
                        className="category-color-dot"
                        style={{ backgroundColor: category.color }}
                    ></span>
                </p>
            </div>
        </main>
    );
}