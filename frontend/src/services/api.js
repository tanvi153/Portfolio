import axios from "axios";

// Vite exposes environment variables prefixed with VITE_ to browser code.
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function submitContactMessage(payload) {
  const response = await apiClient.post("/api/v1/contact", payload);
  return response.data;
}
