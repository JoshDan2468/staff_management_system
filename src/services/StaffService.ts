import seed from "../data/staff.json";
import type { Staff } from "../interfaces/Staff";

const STORAGE_KEY = "staffly.staff";

function normalizeStaff(member: Staff): Staff {
  return {
    ...member,
    role: member.role || member.department || "Staff",
  };
}

function normalizeList(list: Staff[]) {
  return list.map(normalizeStaff);
}

function read(): Staff[] {
  if (typeof window === "undefined") return normalizeList(seed as Staff[]);
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return normalizeList(seed as Staff[]);
  }
  try {
    return normalizeList(JSON.parse(raw) as Staff[]);
  } catch {
    return normalizeList(seed as Staff[]);
  }
}

function write(list: Staff[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function nextId(list: Staff[]) {
  return list.reduce((max, staff) => Math.max(max, staff.id), 0) + 1;
}

export const staffService = {
  list(): Staff[] {
    return read();
  },
  get(id: number): Staff | undefined {
    return read().find((s) => s.id === id);
  },
  create(input: Omit<Staff, "id" | "joinedAt"> & { joinedAt?: string }): Staff {
    const list = read();
    const next: Staff = {
      ...input,
      id: nextId(list),
      joinedAt: input.joinedAt ?? new Date().toISOString().slice(0, 10),
    };
    write([next, ...list]);
    return next;
  },
  update(id: number, patch: Partial<Staff>): Staff | undefined {
    const list = read();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return undefined;
    list[idx] = { ...list[idx], ...patch };
    write(list);
    return list[idx];
  },
  remove(id: number): void {
    write(read().filter((s) => s.id !== id));
  },
};
