export interface Staff {
  id: number;
  name: string;
  email: string;
  department: string;
  phone: string;
  role: string;
  status: "active" | "inactive";
  joinedAt: string;
}
