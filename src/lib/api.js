export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("kh_token");
}

export function saveSession(token, user) {
  window.localStorage.setItem("kh_token", token);
  window.localStorage.setItem("kh_user", JSON.stringify(user));
}

export function clearSession() {
  window.localStorage.removeItem("kh_token");
  window.localStorage.removeItem("kh_user");
}

export async function api(path, options = {}) {
  const {
    method = "GET",
    body,
    auth = false,
    headers: extraHeaders = {},
    signal,
  } = options;

  const token = auth ? getToken() : null;
  const headers = { ...extraHeaders };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: auth ? "include" : "omit",
      cache: "no-store",
      signal,
    });
  } catch {
    throw new ApiError("Cannot reach the server. Please try again.", 0);
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new ApiError(
      payload?.message || `Request failed (${response.status})`,
      response.status,
      payload?.details,
    );
  }

  return payload?.data ?? payload;
}

export const endpoints = {
  health: "/health",
  crops: "/crops",
  allCrops: "/crops/all",
  batches: "/batches",
  latestBatches: "/batches/latest",
  batch: (id) => `/batches/${id}`,
  batchStatus: (id) => `/batches/${id}/status`,
  myBatches: "/batches/mine/all",
  batchOrders: (id) => `/batches/${id}/orders`,
  operatorStats: "/batches/operator/stats",
  adminBatches: "/batches/admin/all",
  register: "/auth/register",
  login: "/auth/login",
  logout: "/auth/logout",
  session: "/auth/session",
  google: "/auth/google",
  profile: "/users/profile",
  adminUsers: "/users/admin/users",
  verifyUser: (id) => `/users/admin/users/${id}/verify`,
  orders: "/orders",
  myOrders: "/orders/my",
  paymentResult: (tranId) => `/orders/result?tran_id=${encodeURIComponent(tranId)}`,
  myPayments: "/payments/my",
  allPayments: "/payments/admin/all",
  adminStats: "/payments/admin/stats",
  assistant: "/ai/harvest-assistant",
  describeBatch: "/ai/describe-batch",
  tips: "/ai/tips",
};
