import { createContext, useContext, useEffect, useState } from "react";
import { getTransactions } from "../api/transactionsApi";
import { getCategories } from "../api/categoriesApi";
import type { Transaction } from "../types/transaction";
import type { Category } from "../types/category";

type AppContextType = {
    transactions: Transaction[];
    categories: Category[];
    loading: boolean;
    refreshData: () => Promise<void>;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    async function loadData() {
        try {
            setLoading(true);

            const [transactionsData, categoriesData] = await Promise.all([
                getTransactions(),
                getCategories(),
            ]);

            setTransactions(transactionsData);
            setCategories(categoriesData);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadData();
    }, []);

    return (
        <AppContext.Provider
            value={{
                transactions,
                categories,
                loading,
                refreshData: loadData,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext() {
    const context = useContext(AppContext);

    if (!context) {
        throw new Error("useAppContext must be used inside AppProvider");
    }

    return context;
}