import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/auth_store";
import { Users } from "lucide-react";

export default function AuthLayout() {
  const user = useAuthStore((s) => s.user);
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-primary text-primary-foreground">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <Users className="h-6 w-6" />
          Staffly
        </div>
        <div>
          <h1 className="text-4xl font-bold leading-tight">
            Manage your team with clarity and ease.
          </h1>
          <p className="mt-4 text-primary-foreground/70 max-w-md">
            A simple workspace to keep track of people, roles, and departments —
            built for small teams that want to move fast.
          </p>
        </div>
        <p className="text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} Staffly
        </p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex items-center gap-2 text-lg font-semibold text-primary">
            <Users className="h-6 w-6" />
            Staffly
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
