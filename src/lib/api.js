import axios from "axios";
import toast from "react-hot-toast";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (
        typeof window !== "undefined" &&
        !window.location.pathname.includes("/login")
      ) {
        window.location.href = "/login";
      }
    }

    const message = error.response?.data?.message || "Something went wrong";
    toast.error(message);
    return Promise.reject(error);
  },
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  logout: () => api.post("/auth/logout"),
  getMe: () => api.get("/auth/me"),
};

// User APIs
export const userAPI = {
  // Get all users with pagination and filters
  getAll: (params = {}) => {
    const queryParams = new URLSearchParams();
    if (params.page) queryParams.append("page", params.page);
    if (params.limit) queryParams.append("limit", params.limit);
    if (params.role) queryParams.append("role", params.role);
    if (params.search) queryParams.append("search", params.search);
    if (params.sortBy) queryParams.append("sortBy", params.sortBy);
    if (params.sortOrder) queryParams.append("sortOrder", params.sortOrder);
    if (params.status) queryParams.append("status", params.status);

    const url = `/users${queryParams.toString() ? `?${queryParams}` : ""}`;
    return api.get(url);
  },

  // Get user by ID
  getById: (id) => api.get(`/users/${id}`),

  // Update user
  update: (id, data) => api.put(`/users/${id}`, data),

  // Update user role (admin only)
  updateRole: (id, role) => api.patch(`/users/${id}/role`, { role }),

  // Delete user
  delete: (id) => api.delete(`/users/${id}`),
};

// Project APIs
export const projectAPI = {
  getAll: () => api.get("/projects"),
  create: (data) => api.post("/projects", data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
};

// Section APIs
export const sectionAPI = {
  getByProject: (projectId) => api.get(`/sections/${projectId}`),
  create: (data) => api.post("/sections", data),
  update: (id, data) => api.put(`/sections/${id}`, data),
  delete: (id) => api.delete(`/sections/${id}`),
};

// Task APIs
export const taskAPI = {
  getAll: (filters) => api.get("/tasks", { params: filters }),
  create: (data) => api.post("/tasks", data),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  delete: (id) => api.delete(`/tasks/${id}`),
};

// Dashboard APIs
export const dashboardAPI = {
  getAdmin: () => api.get("/dashboard/admin"),
  getManager: () => api.get("/dashboard/manager"),
  getMember: () => api.get("/dashboard/member"),
};

// Export API
export const exportAPI = {
  exportData: (data) => api.post("/export", data, { responseType: "blob" }),
};

export default api;
