import { type FormEvent, useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import type { Staff } from "../interfaces/Staff";

type StaffInput = Omit<Staff, "id" | "joinedAt">;

interface Props {
  initialValue?: Staff;
  onSubmit: (values: StaffInput) => void;
  onCancel: () => void;
}

const empty: StaffInput = {
  name: "",
  email: "",
  role: "",
  department: "",
  phone: "",
  status: "active",
};

export default function StaffForm({ initialValue, onSubmit, onCancel }: Props) {
  const [values, setValues] = useState<StaffInput>(
    initialValue
      ? {
          name: initialValue.name,
          email: initialValue.email,
          role: initialValue.role,
          department: initialValue.department,
          phone: initialValue.phone,
          status: initialValue.status,
        }
      : empty,
  );

  const set = <K extends keyof StaffInput>(key: K, value: StaffInput[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2 col-span-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            required
          />
        </div>
        <div className="space-y-2 col-span-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <Input
            id="role"
            value={values.role}
            onChange={(e) => set("role", e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="department">Department</Label>
          <Input
            id="department"
            value={values.department}
            onChange={(e) => set("department", e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={values.status}
            onValueChange={(v) => set("status", v as StaffInput["status"])}
          >
            <SelectTrigger id="status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{initialValue ? "Save changes" : "Add staff"}</Button>
      </div>
    </form>
  );
}
