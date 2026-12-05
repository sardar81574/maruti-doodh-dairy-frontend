
import axios from "axios";

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api",

  headers: {
    "Content-Type": "application/json"
  },

  withCredentials: true
});

let refreshPromise = null;

// Add correct token according to API route
API.interceptors.request.use(
  (config) => {
    const requestURL = config.url || "";

    const isAdminRoute =
      requestURL.startsWith("/admin") ||
      requestURL.startsWith("/orders/analytics") ||
      requestURL.startsWith("/orders/");

    const token = isAdminRoute
      ? localStorage.getItem("adminToken")
      : localStorage.getItem("customerToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Automatically refresh expired customer access token
API.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!error.response || !originalRequest) {
      return Promise.reject(error);
    }

    const requestURL = originalRequest.url || "";

    const isAdminRoute =
      requestURL.startsWith("/admin") ||
      requestURL.startsWith("/orders/analytics") ||
      requestURL.startsWith("/orders/");

    const excludedRoutes = [
      "/customer-auth/login",
      "/customer-auth/register",
      "/customer-auth/google",
      "/customer-auth/refresh",
      "/customer-auth/logout"
    ];

    const isExcluded = excludedRoutes.some((route) =>
      requestURL.includes(route)
    );

    if (
      isAdminRoute ||
      error.response.status !== 401 ||
      originalRequest._retry ||
      isExcluded ||
      !localStorage.getItem("customerToken")
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = API.post("/customer-auth/refresh")
          .then((response) => {
            const newToken = response.data.token;

            if (!newToken) {
              throw new Error("Access token missing.");
            }

            localStorage.setItem("customerToken", newToken);

            if (response.data.customer) {
              localStorage.setItem(
                "customerData",
                JSON.stringify(response.data.customer)
              );
            }

            return newToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

      return API(originalRequest);

    } catch (refreshError) {
      localStorage.removeItem("customerToken");
      localStorage.removeItem("customerData");

      return Promise.reject(refreshError);
    }
  }
);

export default API;
