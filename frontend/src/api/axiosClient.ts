import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor gắn ví vào Header
axiosClient.interceptors.request.use((config) => {
  const walletAddress = localStorage.getItem("walletAddress");

  if (walletAddress && config.headers) {
    config.headers["x-user-address"] = walletAddress.toLowerCase();
  }

  return config;
});

// Response interceptor
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || "Lỗi kết nối Server";
    return Promise.reject(new Error(message));
  },
);

export default axiosClient;
