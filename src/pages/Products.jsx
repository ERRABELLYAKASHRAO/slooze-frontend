import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getProducts } from "../api/products";
import { useAuth } from "../context/AuthContext";
import { PERMISSIONS, can } from "../utils/permissions";

export default function Products() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);

  useEffect(() => {
    getProducts().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  if (loading)
    return (
      <div className="text-center mt-20 text-xl font-semibold animate-pulse">
        Loading products...
      </div>
    );

  return (
    <div
      className="
        max-w-5xl mx-auto mt-12 p-8
        bg-white text-zinc-900
        dark:bg-zinc-900 dark:text-zinc-100
        border border-zinc-300 dark:border-zinc-700
        rounded-2xl shadow-xl
        transition-all duration-500
      "
    >
      {/* TOP BAR */}
      <div className="flex justify-between items-center mb-8">
        <h1
          className="
            text-4xl font-extrabold
            bg-gradient-to-r from-purple-500 to-blue-500
            bg-clip-text text-transparent
            drop-shadow-xl
          "
        >
          Products
        </h1>

        {can(user.role, PERMISSIONS.ACTIONS.ADD_PRODUCT) && (
          <Link
            to="/products/new"
            className="
              px-5 py-2 rounded-xl text-white
              bg-gradient-to-r from-blue-600 to-purple-600
              hover:from-purple-600 hover:to-blue-600
              transition-all duration-300
              shadow-lg hover:shadow-purple-500/40
            "
          >
            + Add Product
          </Link>
        )}
      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-xl border border-zinc-300 dark:border-zinc-700">
        <table className="w-full text-left">
          <thead>
            <tr
              className="
                bg-zinc-200 text-zinc-900
                dark:bg-zinc-800 dark:text-zinc-100
              "
            >
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Price</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map((p) => (
              <tr
                key={p.id}
                className="
                  border-t border-zinc-300 dark:border-zinc-700
                  hover:bg-zinc-100 dark:hover:bg-zinc-800
                  transition-all duration-300
                "
              >
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.category}</td>
                <td className="p-3">{p.qty}</td>
                <td className="p-3">₹{p.price}</td>

                <td className="p-3 text-center">
                  {can(user.role, PERMISSIONS.ACTIONS.EDIT_PRODUCT) && (
                    <Link
                      to={`/products/${p.id}/edit`}
                      className="
                        text-blue-600 dark:text-blue-300
                        hover:text-purple-600 dark:hover:text-purple-300
                        transition-all duration-300 underline
                      "
                    >
                      Edit
                    </Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
