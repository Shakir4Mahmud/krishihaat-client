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
  uploadImage: "/uploads/image",
};

const UPLOAD_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new ApiError("Could not read that image file.", 400));
    reader.readAsDataURL(file);
  });
}

function loadBrowserImage(src) {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new ApiError("That file could not be opened as an image.", 400));
    image.src = src;
  });
}

async function prepareImageForUpload(file) {
  const type = String(file.type || "").toLowerCase();
  if (!UPLOAD_TYPES.includes(type)) {
    throw new ApiError("Choose a JPG, PNG, WebP or GIF image.", 400);
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new ApiError("Image must be 20 MB or smaller.", 400);
  }

  const dataUrl = await readFileAsDataUrl(file);
  if (type === "image/gif") {
    if (file.size <= 4 * 1024 * 1024) return dataUrl;
    throw new ApiError("GIF images must be 4 MB or smaller.", 400);
  }

  const image = await loadBrowserImage(dataUrl);
  const width = image.naturalWidth || image.width || 1;
  const height = image.naturalHeight || image.height || 1;
  const scale = Math.min(1, 1600 / Math.max(width, height));
  if (scale === 1 && file.size <= 1.5 * 1024 * 1024 && type === "image/jpeg") {
    return dataUrl;
  }

  // Resize/re-encode in the browser so uploads stay quick and under the API limit.
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const context = canvas.getContext("2d");
  if (!context) return dataUrl;
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.86);
}

/** Compress the selected photo in the browser, then upload it through the API to ImgBB. */
export async function uploadImage(file) {
  if (!file) throw new ApiError("Choose an image file to upload.", 400);
  const dataUrl = await prepareImageForUpload(file);
  const token = getToken();
  if (!token) throw new ApiError("Please sign in to upload images.", 401);

  let response;
  try {
    response = await fetch(`${API_BASE}/uploads/image`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ image: dataUrl, name: file.name }),
    });
  } catch {
    throw new ApiError("Cannot reach the server. Please make sure the API is running, then try again.", 0);
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new ApiError(
      payload?.message || `Image upload failed (${response.status})`,
      response.status,
      payload?.details,
    );
  }

  return payload?.data ?? payload;
}
