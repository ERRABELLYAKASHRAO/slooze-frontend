import { useEffect, useState } from "react";
import { getProducts } from "../api/products";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    lowStock: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then((items) => {
      const categories = new Set(items.map((p) => p.category));
      const lowStockCount = items.filter((p) => p.qty < 10).length;

      setStats({
        totalProducts: items.length,
        totalCategories: categories.size,
        lowStock: lowStockCount,
      });

      setLoading(false);
    });
  }, []);

  if (loading)
    return (
      <div className="text-center mt-20 text-xl animate-pulse">
        Loading dashboard...
      </div>
    );

  return (
    <div
      className="
        max-w-5xl mx-auto mt-12 p-10
        bg-white text-zinc-900
        dark:bg-zinc-900 dark:text-zinc-100
        border border-zinc-300 dark:border-zinc-700
        rounded-2xl shadow-xl
        transition-all duration-500
      "
    >
      <h1
        className="
          text-4xl font-extrabold mb-10 
          bg-gradient-to-r from-purple-500 to-blue-500 
          bg-clip-text text-transparent
        "
      >
        Dashboard Overview
      </h1>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

        {/* CARD 1 */}
        <div
          className="
            p-6 rounded-2xl shadow-lg border
            bg-white text-zinc-900
            border-zinc-300
            dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700
            transition-all duration-300
          "
        >
          <h2 className="text-lg font-semibold">Total Products</h2>
          <p className="text-4xl font-extrabold mt-2">{stats.totalProducts}</p>
        </div>

        {/* CARD 2 */}
        <div
          className="
            p-6 rounded-2xl shadow-lg border
            bg-white text-zinc-900
            border-zinc-300
            dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700
            transition-all duration-300
          "
        >
          <h2 className="text-lg font-semibold">Categories</h2>
          <p className="text-4xl font-extrabold mt-2">{stats.totalCategories}</p>
        </div>

        {/* CARD 3 */}
        <div
          className="
            p-6 rounded-2xl shadow-lg border
            bg-white text-zinc-900
            border-zinc-300
            dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700
            transition-all duration-300
          "
        >
          <h2 className="text-lg font-semibold">Low Stock Items</h2>
          <p className="text-4xl font-extrabold mt-2">{stats.lowStock}</p>
        </div>
      </div>

      {/* FOOTER MESSAGE */}
      <div className="mt-12 text-center text-lg opacity-80">
        Manage your commodities efficiently ✨
      </div>
    </div>
  );
}
