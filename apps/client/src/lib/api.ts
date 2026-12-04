export interface User {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  created_at: string;
}

export const API_URL = import.meta.env.VITE_API_URL;

async function request<T>(
  method: string,
  path: string,
  body?: unknown
): Promise<T> {
  const res = await fetch(`${API_URL}/api/auth/${path}`, {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Something went wrong");
  return data.user;
}

export const api = {
  me: () => request<User>("GET", "me"),
  login: (email: string, password: string) =>
    request<User>("POST", "login", { email, password }),
  register: (email: string, password: string) =>
    request<User>("POST", "register", { email, password }),
  logout: () => request<{ ok: true }>("POST", "logout")
};
