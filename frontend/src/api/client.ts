import axios from "axios";

const baseURL =
  import.meta.env.VITE_EDUPATH_API_URL?.toString() ??
  import.meta.env.PROD
    ? "https://edupath-x-api.onrender.com"  // Remplacer par votre URL Render/Railway
    : "http://localhost:8000";

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
});

