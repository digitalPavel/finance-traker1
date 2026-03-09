import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { deleteCategory, getCategories } from "../api/categoriesApi";
import type { Category, CategoryType } from "../types/category";

export default function CategoriesListPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [filterType, setFilterType] = useState<"All" | CategoryType>("All");

    useEffect(() => {
        async function loadCategories() {
            try {
                setIsLoading(true);
                setError(null);

                const data = await getCategories();
                setCategories(data);
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Failed to load categories."
                );
            } finally {
                setIsLoading(false);
            }
        }

        loadCategories();
    }, []);

    async function handleDelete(id: number) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (!confirmed) return;

        try {
            await deleteCategory(id);
            setCategories((prev) => prev.filter((category) => category.id !== id));
        } catch {
            alert("Failed to delete category.");
        }
    }

    const filteredCategories = useMemo(() => {
        if (filterType === "All") {
            return categories;
        }

        return categories.filter((category) => category.type === filterType);
    }, [categories, filterType]);

    if (isLoading) return <p>Loading categories...</p>;
    if (error) return <p className="error-text">{error}</p>;

    return (
        <main>
            <h1 className="page-title">Categories</h1>

            <div className="toolbar">
                <Link to="/categories/new">
                    <button>Create Category</button>
                </Link>

                <div>
                    <label htmlFor="category-filter">Filter by type:</label>
                    <select
                        id="category-filter"
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value as "All" | CategoryType)}
                    >
                        <option value="All">All</option>
                        <option value="Expense">Expense</option>
                        <option value="Income">Income</option>
                    </select>
                </div>
            </div>

            {filteredCategories.length === 0 ? (
                <p className="empty-text">No categories found.</p>
            ) : (
                <ul className="list">
                    {filteredCategories.map((category) => (
                        <li key={category.id} className="list-item">
                            <div className="list-item-row">
                                <div className="list-item-main">
                                    <strong>{category.name}</strong>
                                    <span
                                        className={
                                            category.type === "Income" ? "badge-income" : "badge-expense"
                                        }
                                    >
                                        {category.type}
                                    </span>
                                    <span>— Budget: ${category.monthlyBudget}</span>
                                    <span
                                        className="category-color-dot"
                                        style={{ backgroundColor: category.color }}
                                    />
                                </div>

                                <div className="list-item-actions">
                                    <Link to={`/categories/${category.id}`}>View</Link>
                                    <Link to={`/categories/${category.id}/edit`}>Edit</Link>
                                    <button
                                        className="delete-button"
                                        onClick={() => handleDelete(category.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}