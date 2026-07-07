import { Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "../auth_pages/auth_layout";
import MainLayout from "../auth_pages/main_layout";
import Login from "../auth_pages/Login";
import Register from "../auth_pages/Register";
import ForgotPassword from "../auth_pages/ForgotPassword";
import Dashboard from "../Dashboard/Dashboard";
import Staff from "../Dashboard/Staff";
import { useAuthStore } from "../store/auth_store";

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route
        element={
          <PrivateRoute>
            <MainLayout />
          </PrivateRoute>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/staff" element={<Staff />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
