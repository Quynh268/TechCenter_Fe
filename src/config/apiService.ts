import axios from "axios";
import Cookies from "js-cookie";
import type { InternalAxiosRequestConfig, AxiosResponse } from "axios";

export const https = axios.create({
  baseURL: "https://localhost:7280/api/",
  timeout: 100000,
});

// ===========================
// REQUEST INTERCEPTOR
// ===========================
https.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Lấy token từ cookie - ưu tiên cookie giáo viên, sau đó mới đến cookie học viên
    let userCookie = Cookies.get("userGiaoVien");
    if (!userCookie) {
      userCookie = Cookies.get("user");
    }
    if (userCookie) {
      try {
        const obj = JSON.parse(userCookie);
        if (obj.token) {
          config.headers = config.headers || {};
          config.headers["Authorization"] = `Bearer ${obj.token}`;
        }
      } catch {}
    }

    // Nếu không phải FormData → set JSON header
    if (!(config.data instanceof FormData)) {
      config.headers = config.headers || {};
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ===========================
// RESPONSE INTERCEPTOR
// ===========================
https.interceptors.response.use(
  (response: AxiosResponse) => {
    /**
     * Backend trả kiểu:
     * {
     *   status: 200,
     *   message: "...",
     *   data: { ... }
     * }
     *
     * → Trả về trực tiếp response.data.data
     */

    return response.data; // fallback
  },
  (error) => {
    const res = error?.response?.data;
    return Promise.reject(res || error);
  }
);
