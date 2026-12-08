const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8100";

async function request(path, options = {}) {
  const token = localStorage.getItem("angaqua_token");
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API}${path}`, {
    ...options,
    headers,
  });

  const text = await response.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch { data = { detail: text }; }

  if (!response.ok) {
    throw new Error(data.detail || "Request failed");
  }
  return data;
}

export const api = {
  publicOrder: (body) => request("/api/public/orders", { method: "POST", body: JSON.stringify(body) }),
  publicContact: (body) => request("/api/public/contact", { method: "POST", body: JSON.stringify(body) }),
  login: (body) => request("/api/auth/login", { method: "POST", body: JSON.stringify(body) }),
  me: () => request("/api/auth/me"),
  clients: () => request("/api/staff/clients"),
  client: (id) => request(`/api/staff/clients/${id}`),
  orders: () => request("/api/staff/orders"),
  enquiries: () => request("/api/staff/enquiries"),
  interactions: () => request("/api/staff/interactions"),
  addInteraction: (body) => request("/api/staff/interactions", { method: "POST", body: JSON.stringify(body) }),
  followups: () => request("/api/staff/followups"),
  addFollowup: (body) => request("/api/staff/followups", { method: "POST", body: JSON.stringify(body) }),
  updateOrder: (id, status) => request(`/api/staff/orders/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
  updateEnquiry: (id, status) => request(`/api/staff/enquiries/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
  users: () => request("/api/admin/users"),
  createUser: (body) => request("/api/admin/users", { method: "POST", body: JSON.stringify(body) }),
  updateUser: (id, body) => request(`/api/admin/users/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  activities: () => request("/api/admin/activities"),
};