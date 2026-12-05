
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

// GET API path
const getRequestPath = (config) => {
  return (config.url || "").split("?")[0];
};

// Check whether request requires ADMIN token
const isAdminRequest = (config) => {
  const path = getRequestPath(config);
  const method = (config.method || "get").toUpperCase();

  // Admin dashboard and admin authentication routes
  if (path.startsWith("/admin")) {
    return true;
  }

  // Admin: all orders list
  if (path === "/orders" && method === "GET") {
    return true;
  }

  // Admin: order analytics
  if (
    path === "/orders/analytics" &&
    method === "GET"
  ) {
    return true;
  }

  // Admin: update order status
  if (
    /^\/orders\/[^/]+\/status$/.test(path) &&
    method === "PATCH"
  ) {
    return true;
  }

  // Admin: delete order
  if (
    /^\/orders\/[^/]+$/.test(path) &&
    method === "DELETE"
  ) {
    return true;
  }

  // Admin: add, update or delete products
  if (
    /^\/products(?:\/[^/]+)?$/.test(path) &&
    ["POST", "PUT", "PATCH", "DELETE"].includes(method)
  ) {
    return true;
  }

  return false;
};

// Public product GET requests do not need a token
const isPublicProductRequest = (config) => {
  const path = getRequestPath(config);
  const method = (config.method || "get").toUpperCase();

  return (
    method === "GET" &&
    /^\/products(?:\/[^/]+)?$/.test(path)
  );
};

// REQUEST INTERCEPTOR
API.interceptors.request.use(
  (config) => {
    const isAdmin = isAdminRequest(config);
    const isPublicProduct = isPublicProductRequest(config);

    let token = null;

    if (isAdmin) {
      token = localStorage.getItem("adminToken");
    } else if (!isPublicProduct) {
      token = localStorage.getItem("customerToken");
    }

    config.headers = config.headers || {};

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR
// Automatically refresh expired CUSTOMER access token
API.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!error.response || !originalRequest) {
      return Promise.reject(error);
    }

    const status = error.response.status;

    const isAdmin = isAdminRequest(originalRequest);

    const requestURL = getRequestPath(originalRequest);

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

    // Never refresh admin or public product requests
    if (
      isAdmin ||
      isPublicProductRequest(originalRequest) ||
      status !== 401 ||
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

      originalRequest.headers =
        originalRequest.headers || {};

      originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

      return API(originalRequest);

    } catch (refreshError) {
      localStorage.removeItem("customerToken");
      localStorage.removeItem("customerData");

      window.dispatchEvent(
        new Event("customer-auth-changed")
      );

      return Promise.reject(refreshError);
    }
  }
);

export default API;
