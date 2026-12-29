import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { clearAuthenticated } from "../../auth";

// The server is the source of truth for "am I logged in?": the httpOnly
// cookie can't be read by JavaScript, so AuthProvider asks /auth/me instead
// of trusting a localStorage flag that anyone can set in DevTools.
export default function ProtectedRouter() {
  const { user, loading, error } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-sm text-gray-500">
        Checking your session…
      </div>
    );
  }

  if (error || !user) {
    clearAuthenticated();
    return <Navigate replace to="/" />;
  }

  return <Outlet />;
}
