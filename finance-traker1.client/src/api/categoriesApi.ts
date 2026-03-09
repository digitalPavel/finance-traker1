import type {
    Category,
    CreateCategoryDto,
    UpdateCategoryDto,
} from "../types/category";

const BASE_URL = "https://localhost:7240/api/categories";

export async function getCategories(): Promise<Category[]> {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
        throw new Error("Failed to load categories.");
    }

    return response.json();
}

export async function getCategoryById(id: number): Promise<Category> {
    const response = await fetch(`${BASE_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Failed to load category.");
    }

    return response.json();
}

export async function createCategory(dto: CreateCategoryDto): Promise<Category> {
    const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(dto),
    });

    if (!response.ok) {
        throw new Error("Failed to create category.");
    }

    return response.json();
}

export async function updateCategory(
    id: number,
    dto: UpdateCategoryDto
): Promise<void> {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(dto),
    });

    if (!response.ok) {
        throw new Error("Failed to update category.");
    }
}

export async function deleteCategory(id: number): Promise<void> {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Failed to delete category.");
    }
}