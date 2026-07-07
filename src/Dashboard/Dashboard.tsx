import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Building2, UserCheck, UserMinus, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { staffService } from "../services/StaffService";
import StaffCard from "../components/StaffCards";

export default function Dashboard() {
  const staff = useMemo(() => staffService.list(), []);

  const stats = useMemo(() => {
    const active = staff.filter((s) => s.status === "active").length;
    const inactive = staff.length - active;
    const departments = new Set(staff.map((s) => s.department)).size;
    return { total: staff.length, active, inactive, departments };
  }, [staff]);

  const recent = staff.slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Overview of your team at a glance.</p>
        </div>
        <Button asChild>
          <Link to="/staff">Manage staff</Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total staff" value={stats.total} icon={Users} />
        <StatCard label="Active" value={stats.active} icon={UserCheck} />
        <StatCard label="Inactive" value={stats.inactive} icon={UserMinus} />
        <StatCard label="Departments" value={stats.departments} icon={Building2} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Recently added</h2>
          <Link to="/staff" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recent.map((member) => (
            <StaffCard key={member.id} staff={member} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-foreground">{value}</div>
      </CardContent>
    </Card>
  );
}
