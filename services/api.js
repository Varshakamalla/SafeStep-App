import axios from "axios";

const API_BASE_URL = "http://192.168.0.103:8000"; // ✅ MUST MATCH BACKEND

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
