import type {
    Transaction,
    CreateTransactionDto,
    UpdateTransactionDto,
} from "../types/transaction";

const BASE_URL = "https://localhost:7240/api/transactions";

export async function getTransactions(): Promise<Transaction[]> {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
        throw new Error("Failed to load transactions.");
    }

    return response.json();
}

export async function getTransactionById(id: number): Promise<Transaction> {
    const response = await fetch(`${BASE_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Failed to load transaction.");
    }

    return response.json();
}

export async function createTransaction(
    dto: CreateTransactionDto
): Promise<Transaction> {
    const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(dto),
    });

    if (!response.ok) {
        throw new Error("Failed to create transaction.");
    }

    return response.json();
}

export async function updateTransaction(
    id: number,
    dto: UpdateTransactionDto
): Promise<void> {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(dto),
    });

    if (!response.ok) {
        throw new Error("Failed to update transaction.");
    }
}

export async function deleteTransaction(id: number): Promise<void> {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Failed to delete transaction.");
    }
}