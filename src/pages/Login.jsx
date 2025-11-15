import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (!success) {
      setError("Invalid email or password ❌");
    }
  };

  return (
    <div
      className="
        min-h-screen flex items-center justify-center 
        bg-white text-zinc-900
        dark:bg-gradient-to-br dark:from-zinc-900 dark:via-black dark:to-zinc-950 
        dark:text-zinc-100
        transition-all duration-500
      "
    >
      {/* LOGIN CARD */}
      <div
        className="
          w-full max-w-md p-10 
          bg-white/80 text-zinc-900
          dark:bg-white/10 dark:text-zinc-100
          backdrop-blur-2xl 
          rounded-3xl 
          border border-zinc-300 dark:border-zinc-700
          shadow-2xl
          animate-fadeIn
          transition-all duration-500
        "
      >
        {/* HEADING */}
        <h2
          className="
            text-4xl font-extrabold text-center mb-8
            bg-gradient-to-r from-purple-500 to-blue-500 
            bg-clip-text text-transparent
            drop-shadow-xl
          "
        >
          Welcome
        </h2>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="text-red-500 text-center mb-4 font-semibold">
            {error}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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

          {/* LOGIN BUTTON */}
          <button
            className="
              w-full py-3 rounded-xl text-lg font-semibold
              bg-gradient-to-r from-purple-600 to-blue-600
              hover:from-blue-600 hover:to-purple-600
              transition-all duration-500
              shadow-xl hover:shadow-purple-500/40
              hover:scale-[1.03] active:scale-95
              text-white
            "
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
