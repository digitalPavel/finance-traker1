export interface Transaction {
    id: number;
    amount: number;
    merchant: string;
    date: string;
    description: string;
    categoryId: number;
    categoryName?: string;
}

export interface CreateTransactionDto {
    amount: number;
    merchant: string;
    date: string;
    description: string;
    categoryId: number;
}

export interface UpdateTransactionDto {
    amount: number;
    merchant: string;
    date: string;
    description: string;
    categoryId: number;
}