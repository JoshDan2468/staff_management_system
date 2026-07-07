import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import StaffTable from "../components/StaffList";
import StaffForm from "../components/StaffForm";
import { staffService } from "../services/StaffService";
import type { Staff } from "../interfaces/Staff";

export default function StaffPage() {
  const [staff, setStaff] = useState<Staff[]>(() => staffService.list());
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Staff | null>(null);

  const refresh = () => setStaff(staffService.list());

  const filtered = staff.filter((s) => {
    const q = query.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.role.toLowerCase().includes(q) ||
      s.department.toLowerCase().includes(q)
    );
  });

  const handleSave = (values: Omit<Staff, "id" | "joinedAt">) => {
    if (editing) {
      staffService.update(editing.id, values);
      toast.success("Staff member updated");
    } else {
      staffService.create(values);
      toast.success("Staff member added");
    }
    refresh();
    setOpen(false);
    setEditing(null);
  };

  const handleEdit = (member: Staff) => {
    setEditing(member);
    setOpen(true);
  };

  const handleDelete = (member: Staff) => {
    staffService.remove(member.id);
    toast.success(`Removed ${member.name}`);
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Staff</h1>
          <p className="text-sm text-muted-foreground">
            {staff.length} {staff.length === 1 ? "member" : "members"} in your team.
          </p>
        </div>

        <Dialog
          open={open}
          onOpenChange={(o) => {
            setOpen(o);
            if (!o) setEditing(null);
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add staff
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? "Edit staff member" : "Add staff member"}</DialogTitle>
            </DialogHeader>
            <StaffForm
              initialValue={editing ?? undefined}
              onSubmit={handleSave}
              onCancel={() => {
                setOpen(false);
                setEditing(null);
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, email, role..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <StaffTable staff={filtered} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
