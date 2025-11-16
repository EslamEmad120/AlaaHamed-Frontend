import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:1337/api", // غيّرها لو السيرفر أونلاين
});

// 🛡️ إضافة التوكن تلقائيًا في كل الطلبات
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    delete config.headers.Authorization;
  }
  return config;
});

export default api;
