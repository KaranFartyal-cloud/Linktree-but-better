import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

  // IMPORTANT
  // Allows Express session cookie
  // to be sent with requests.
  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
