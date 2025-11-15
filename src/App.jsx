import { Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import ProductForm from "./pages/ProductForm";
import ProtectedRoute from "./components/ProtectedRoute";

import { useAuth } from "./context/AuthContext";
import { useTheme } from "./context/ThemeContext";

import { PERMISSIONS, can } from "./utils/permissions";

export default function App() {
  const { user, logout } = useAuth();
  const { toggleTheme, theme } = useTheme();

  // If not logged in → show login
  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <div
      className="
        min-h-screen 
        bg-white text-zinc-900
        dark:bg-zinc-950 dark:text-zinc-100
        transition-all duration-500
      "
    >

      {/* NAVBAR (Always Dark) */}
      <nav
        className="
          p-4 flex items-center justify-between
          bg-zinc-900 text-zinc-100
          border-b border-zinc-700
          shadow-lg
          transition-all duration-500
        "
      >
        {/* LEFT MENU */}
        <div className="flex gap-6 text-lg font-medium">
          <Link
            to="/"
            className="hover:text-purple-400 transition-all duration-300"
          >
            Home
          </Link>

          {can(user.role, PERMISSIONS.MENU.PRODUCTS) && (
            <Link
              to="/products"
              className="hover:text-blue-400 transition-all duration-300"
            >
              Products
            </Link>
          )}

          {can(user.role, PERMISSIONS.MENU.DASHBOARD) && (
            <Link
              to="/dashboard"
              className="hover:text-pink-400 transition-all duration-300"
            >
              Dashboard
            </Link>
          )}
        </div>

        {/* RIGHT MENU */}
        <div className="flex items-center gap-4">

          {/* THEME SWITCH */}
          <button
            onClick={toggleTheme}
            className="
              px-4 py-2 rounded-xl text-white
              bg-gradient-to-r from-blue-500 to-purple-500
              hover:from-purple-600 hover:to-blue-600
              transition-all duration-500
              shadow-md hover:shadow-purple-500/40
            "
          >
            {theme === "light" ? "🌞 Light" : "🌙 Dark"}
          </button>

          {/* LOGOUT BUTTON */}
          <button
            onClick={logout}
            className="
              px-4 py-2 rounded-xl text-white
              bg-gradient-to-r from-red-600 to-pink-600
              hover:from-pink-600 hover:to-red-600
              transition-all duration-500
              shadow-md hover:shadow-red-500/40
              active:scale-95
            "
          >
            Logout
          </button>
        </div>
      </nav>

      {/* MAIN APP ROUTES */}
      <div className="p-4">
        <Routes>
          <Route
            path="/"
            element={
              <div className="text-center mt-10 text-5xl font-extrabold drop-shadow-lg">
                Welcome ✨
              </div>
            }
          />

          <Route
            path="/products"
            element={
              <ProtectedRoute roles={["Manager", "Store Keeper"]}>
                <Products />
              </ProtectedRoute>
            }
          />

          <Route
            path="/products/new"
            element={
              <ProtectedRoute roles={["Manager", "Store Keeper"]}>
                <ProductForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/products/:id/edit"
            element={
              <ProtectedRoute roles={["Manager", "Store Keeper"]}>
                <ProductForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute roles={["Manager"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}
