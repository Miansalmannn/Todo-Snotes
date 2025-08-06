import axios from "axios";

// Create a reusable axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
  withCredentials: true,
});

// Helper: Convert JSON to x-www-form-urlencoded
const toFormUrlEncoded = (data: Record<string, string>) =>
  new URLSearchParams(data).toString();

// 🔐 Login user — returns full response (so you can check status)
export const loginUser = async (data: { username: string; password: string }) => {
  return await API.post("/login", toFormUrlEncoded(data), {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
};

// 📝 Register user — returns full response
export const registerUser = async (data: { username: string; password: string }) => {
  return await API.post("/register", toFormUrlEncoded(data), {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
};
