import { Mail, Phone } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import type { Staff } from "../interfaces/Staff";

interface Props {
  staff: Staff;
}

export default function StaffCard({ staff }: Props) {
  const initials = staff.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="font-semibold text-foreground truncate">{staff.name}</div>
              <Badge variant={staff.status === "active" ? "default" : "secondary"}>
                {staff.status}
              </Badge>
            </div>
            <div className="text-xs text-muted-foreground">{staff.role}</div>
            <div className="mt-3 space-y-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 truncate">
                <Mail className="h-3.5 w-3.5" /> {staff.email}
              </div>
              {staff.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5" /> {staff.phone}
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}