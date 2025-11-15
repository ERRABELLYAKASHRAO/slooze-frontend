import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addProduct, getProductById, updateProduct } from "../api/products";

export default function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    name: "",
    category: "",
    qty: "",
    price: "",
  });

  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      getProductById(id).then((p) => {
        if (p) setForm(p);
        setLoading(false);
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.category || !form.qty || !form.price) {
      alert("All fields are required");
      return;
    }

    if (isEdit) {
      updateProduct(id, form).then(() => navigate("/products"));
    } else {
      addProduct(form).then(() => navigate("/products"));
    }
  };

  if (loading)
    return (
      <div className="text-center mt-20 text-xl animate-pulse">
        Loading...
      </div>
    );

  return (
    <div
      className="
        max-w-xl mx-auto mt-12 p-10
        bg-white text-zinc-900
        dark:bg-zinc-900 dark:text-zinc-100
        border border-zinc-300 dark:border-zinc-700
        rounded-2xl shadow-xl
        transition-all duration-500
      "
    >
      <h1
        className="
          text-4xl font-extrabold mb-8
          bg-gradient-to-r from-purple-500 to-blue-500
          bg-clip-text text-transparent
        "
      >
        {isEdit ? "Edit Product" : "Add Product"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* NAME */}
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Product Name"
          className="
            w-full p-3 rounded-xl
            bg-white text-zinc-900 
            dark:bg-zinc-800 dark:text-zinc-100
            border border-zinc-300 dark:border-zinc-700
            placeholder-zinc-500 dark:placeholder-zinc-400
            focus:outline-none focus:ring-2 focus:ring-blue-500
            transition-all duration-300
          "
        />

        {/* CATEGORY */}
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
          className="
            w-full p-3 rounded-xl
            bg-white text-zinc-900 
            dark:bg-zinc-800 dark:text-zinc-100
            border border-zinc-300 dark:border-zinc-700
            placeholder-zinc-500 dark:placeholder-zinc-400
            focus:outline-none focus:ring-2 focus:ring-purple-500
            transition-all duration-300
          "
        />

        {/* QUANTITY */}
        <input
          name="qty"
          type="number"
          value={form.qty}
          onChange={handleChange}
          placeholder="Quantity"
          className="
            w-full p-3 rounded-xl
            bg-white text-zinc-900 
            dark:bg-zinc-800 dark:text-zinc-100
            border border-zinc-300 dark:border-zinc-700
            placeholder-zinc-500 dark:placeholder-zinc-400
            focus:outline-none focus:ring-2 focus:ring-blue-400
            transition-all duration-300
          "
        />

        {/* PRICE */}
        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Price ₹"
          className="
            w-full p-3 rounded-xl
            bg-white text-zinc-900 
            dark:bg-zinc-800 dark:text-zinc-100
            border border-zinc-300 dark:border-zinc-700
            placeholder-zinc-500 dark:placeholder-zinc-400
            focus:outline-none focus:ring-2 focus:ring-pink-400
            transition-all duration-300
          "
        />

        {/* SUBMIT BUTTON */}
        <button
          className="
            w-full py-3 rounded-xl text-lg font-semibold text-white
            bg-gradient-to-r from-blue-600 to-purple-600
            hover:from-purple-600 hover:to-blue-600
            transition-all duration-300
            shadow-lg hover:shadow-purple-500/40
          "
        >
          {isEdit ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
}
