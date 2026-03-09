import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import CategoriesListPage from "./pages/CategoriesListPage";
import CategoryDetailPage from "./pages/CategoryDetailPage";
import CategoryFormPage from "./pages/CategoryFormPage";
import EditCategoryPage from "./pages/EditCategoryPage";
import TransactionsListPage from "./pages/TransactionsListPage";
import TransactionFormPage from "./pages/TransactionFormPage";
import TransactionDetailPage from "./pages/TransactionDetailPage";
import EditTransactionPage from "./pages/EditTransactionPage";

function App() {
    return (
        <BrowserRouter>
            <div className="app-shell">
                <nav className="topbar">
                    <div className="topbar-title">Finance Tracker</div>
                    <Link to="/">Dashboard</Link>
                    <Link to="/categories">Categories</Link>
                    <Link to="/transactions">Transactions</Link>
                </nav>

                <div className="page-container">
                    <Routes>
                        <Route path="/" element={<DashboardPage />} />
                        <Route path="/categories" element={<CategoriesListPage />} />
                        <Route path="/categories/new" element={<CategoryFormPage />} />
                        <Route path="/categories/:id" element={<CategoryDetailPage />} />
                        <Route path="/categories/:id/edit" element={<EditCategoryPage />} />
                        <Route path="/transactions" element={<TransactionsListPage />} />
                        <Route path="/transactions/new" element={<TransactionFormPage />} />
                        <Route path="/transactions/:id" element={<TransactionDetailPage />} />
                        <Route path="/transactions/:id/edit" element={<EditTransactionPage />} />
                    </Routes>
                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;