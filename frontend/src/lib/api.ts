// Single entry point for talking to the backend.
// Every request goes to VITE_API_URL and sends the httpOnly auth cookie,
// so no call site can forget `credentials: "include"`.
const API_URL = import.meta.env.VITE_API_URL;

export function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  return fetch(`${API_URL}${path}`, {
    ...init,
    credentials: "include",
  });
}
