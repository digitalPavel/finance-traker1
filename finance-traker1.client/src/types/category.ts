export type CategoryType = "Expense" | "Income";

export interface Category {
    id: number;
    name: string;
    type: CategoryType;
    monthlyBudget: number;
    color: string;
}

export interface CreateCategoryDto {
    name: string;
    type: CategoryType;
    monthlyBudget: number;
    color: string;
}

export interface UpdateCategoryDto {
    name: string;
    type: CategoryType;
    monthlyBudget: number;
    color: string;
}