import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("slooze_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password) => {
    // SIMPLE MOCK AUTH - Slooze style
    if (email === "manager@slooze.com" && password === "manager123") {
      const u = { name: "Manager", role: "Manager", email };
      setUser(u);
      localStorage.setItem("slooze_user", JSON.stringify(u));
      return { ok: true };
    }

    if (email === "keeper@slooze.com" && password === "keeper123") {
      const u = { name: "Store Keeper", role: "Store Keeper", email };
      setUser(u);
      localStorage.setItem("slooze_user", JSON.stringify(u));
      return { ok: true };
    }

    return { ok: false, message: "Invalid credentials" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("slooze_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
