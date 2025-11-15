import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, roles }) {
  const { user } = useAuth();

  // Not logged in → redirect to login
  if (!user) return <Navigate to="/login" replace />;

  // Role check
  if (roles && !roles.includes(user.role)) {
    return (
      <div className="text-center mt-10 text-red-500 font-semibold text-xl">
        Access Denied — You do not have permission ❌
      </div>
    );
  }

  return children;
}
