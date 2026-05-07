import type { User } from "@/types/user";

export async function getUsers() {
  const res = await fetch("http://localhost:8080/api/users");

  if (!res.ok) {
    throw new Error(`Error fetching users (${res.status})`);
  }

  const data = await res.json();
  return data.data as User[];
}
