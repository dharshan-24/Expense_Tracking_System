import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000/api/",
});

api.interceptors.request.use(
  config => {

    const token =
      localStorage.getItem(
        "access"
      );

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  }
);

let isRefreshing = false;
let failedQueue: Array<{ resolve: (value?: unknown) => void; reject: (reason?: any) => void }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    const isLoginRequest = originalRequest && originalRequest.url && originalRequest.url.includes("login");
    
    if (!isLoginRequest && error.response && error.response.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise(function(resolve, reject) {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers.Authorization = 'Bearer ' + token;
          return api(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem("refresh");
      if (!refreshToken) {
        processQueue(error, null);
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("currentUser");
        localStorage.setItem("isLoggedIn", "false");
        window.location.hash = "login";
        window.location.reload();
        return Promise.reject(error);
      }

      try {
        const response = await axios.post("http://localhost:8000/api/token/refresh/", {
          refresh: refreshToken
        });
        const newAccessToken = response.data.access;
        localStorage.setItem("access", newAccessToken);
        
        // Update original request authorization header
        api.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken}`;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        
        processQueue(null, newAccessToken);
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("currentUser");
        localStorage.setItem("isLoggedIn", "false");
        window.location.hash = "login";
        window.location.reload();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    } else if (!isLoginRequest && error.response && error.response.status === 403) {
      const isApprovalOrRejection = originalRequest && originalRequest.url && (originalRequest.url.includes("/approve/") || originalRequest.url.includes("/reject/"));
      if (!isApprovalOrRejection) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("currentUser");
        localStorage.setItem("isLoggedIn", "false");
        window.location.hash = "login";
        window.location.reload();
      }
    }
    return Promise.reject(error);
  }
);