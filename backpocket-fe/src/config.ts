const envBackendUrl = import.meta.env.VITE_BACKEND_URL?.trim();

if (!envBackendUrl && !import.meta.env.DEV) {
  throw new Error("VITE_BACKEND_URL is required in production.");
}

export const BACKEND_URL = (envBackendUrl || "http://localhost:3000").replace(/\/+$/, "");
