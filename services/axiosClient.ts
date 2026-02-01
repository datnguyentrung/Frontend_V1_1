import { ENV } from "@/constants/env";
import axios, {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

// API Configuration
const API_CONFIG = {
  BASE_URL: ENV.API_URL,
  TIMEOUT: 30000,
} as const;

// Custom error types
interface ApiError {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
}

// Store reference and callbacks (set after store is created to avoid circular dependency)
let getAccessToken: (() => string | null) | null = null;
let getRefreshToken: (() => string | null) | null = null;
let onTokenRefreshSuccess:
  | ((accessToken: string, refreshToken: string) => void)
  | null = null;
let onTokenRefreshFailure: (() => void) | null = null;

/**
 * Configure axios client with store callbacks
 * This must be called after store is created to avoid circular dependencies
 */
export const configureAxiosClient = (config: {
  getAccessToken: () => string | null;
  getRefreshToken: () => string | null;
  onTokenRefreshSuccess: (accessToken: string, refreshToken: string) => void;
  onTokenRefreshFailure: () => void;
}) => {
  getAccessToken = config.getAccessToken;
  getRefreshToken = config.getRefreshToken;
  onTokenRefreshSuccess = config.onTokenRefreshSuccess;
  onTokenRefreshFailure = config.onTokenRefreshFailure;
};

// Create axios instance with default configuration
const axiosClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: API_CONFIG.TIMEOUT,
});

// Track if we're currently refreshing the token to avoid multiple refresh calls
let isRefreshing = false;
let failedQueue: {
  resolve: (token: string | null) => void;
  reject: (error: Error) => void;
}[] = [];

/**
 * Process queued requests after token refresh
 */
const processQueue = (error: Error | null, token: string | null = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });
  failedQueue = [];
};

/**
 * Refresh the authentication token
 */
const refreshAuthToken = async (): Promise<string | null> => {
  try {
    if (!getRefreshToken) {
      throw new Error("Axios client not configured");
    }

    const currentRefreshToken = getRefreshToken();
    if (!currentRefreshToken) {
      throw new Error("No refresh token available");
    }

    // Call refresh endpoint directly to avoid circular dependency
    const response = await axios.post(`${API_CONFIG.BASE_URL}/auth/refresh`, {
      refreshToken: currentRefreshToken,
    });

    // Extract tokens from backend response structure: { data: { access_token, refresh_token, ... } }
    const accessToken = response.data?.data?.access_token;
    const newRefreshToken = response.data?.data?.refresh_token;

    if (!accessToken || !newRefreshToken) {
      throw new Error("Invalid token refresh response");
    }

    // Update tokens via callback
    if (onTokenRefreshSuccess) {
      onTokenRefreshSuccess(accessToken, newRefreshToken);
    }

    return accessToken;
  } catch (error) {
    // Clear auth on refresh failure
    if (onTokenRefreshFailure) {
      onTokenRefreshFailure();
    }
    throw error;
  }
};

/**
 * Request Interceptor
 * Add authentication token to requests
 */
axiosClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const timestamp = new Date().toISOString();
    const requestId = Math.random().toString(36).substring(7);

    // Store metadata for response logging
    (config as any).metadata = { startTime: Date.now(), requestId };

    // Get access token from callback
    const hasToken = !!getAccessToken?.();
    if (getAccessToken) {
      const accessToken = getAccessToken();
      if (accessToken && config.headers) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
    }

    // Professional logging
    console.log(
      `\n🚀 [API REQUEST] ${requestId}\n` +
        `┌─────────────────────────────────────────────────────────────\n` +
        `│ Timestamp: ${timestamp}\n` +
        `│ Method:    ${config.method?.toUpperCase()}\n` +
        `│ URL:       ${config.baseURL}${config.url}\n` +
        `│ Auth:      ${hasToken ? "✅ Token Present" : "❌ No Token"}\n` +
        `└─────────────────────────────────────────────────────────────`,
    );

    if (config.params) {
      console.log(`│ Params:`, config.params);
    }

    return config;
  },
  (error: AxiosError) => {
    console.error(`\n❌ [API REQUEST ERROR]\n` + `└─ ${error.message}`);
    return Promise.reject(error);
  },
);

/**
 * Response Interceptor
 * Handle responses and errors globally
 */
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    const config = response.config as any;
    const duration = config.metadata
      ? Date.now() - config.metadata.startTime
      : 0;
    const requestId = config.metadata?.requestId || "unknown";
    const timestamp = new Date().toISOString();

    // Professional success logging
    console.log(
      `\n✅ [API SUCCESS] ${requestId}\n` +
        `┌─────────────────────────────────────────────────────────────\n` +
        `│ Timestamp:    ${timestamp}\n` +
        `│ Status:       ${response.status} ${response.statusText}\n` +
        `│ URL:          ${config.baseURL}${config.url}\n` +
        `│ Duration:     ${duration}ms\n` +
        `│ Access:       ✅ GRANTED\n` +
        `│ Data Size:    ${JSON.stringify(response.data).length} bytes\n` +
        `└─────────────────────────────────────────────────────────────`,
    );

    // Return the full response to allow access to data and headers
    return response;
  },
  async (error: AxiosError<ApiError>) => {
    const config = error.config as any;
    const duration = config?.metadata
      ? Date.now() - config.metadata.startTime
      : 0;
    const requestId = config?.metadata?.requestId || "unknown";
    const timestamp = new Date().toISOString();
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Handle network errors
    if (!error.response) {
      console.error(
        `\n🔴 [API NETWORK ERROR] ${requestId}\n` +
          `┌─────────────────────────────────────────────────────────────\n` +
          `│ Timestamp:    ${timestamp}\n` +
          `│ Error:        ${error.message}\n` +
          `│ URL:          ${config?.baseURL}${config?.url}\n` +
          `│ Duration:     ${duration}ms\n` +
          `│ Access:       ❌ NETWORK FAILURE\n` +
          `└─────────────────────────────────────────────────────────────`,
      );
      return Promise.reject({
        message: "Lỗi mạng. Vui lòng kiểm tra kết nối của bạn.",
        statusCode: 0,
      });
    }

    const { status } = error.response;

    // Professional error logging
    const accessStatus =
      status === 401
        ? "🔐 UNAUTHORIZED (Token expired/invalid)"
        : status === 403
          ? "🚫 FORBIDDEN (No permission)"
          : status === 404
            ? "🔍 NOT FOUND"
            : status >= 500
              ? "💥 SERVER ERROR"
              : `❌ ERROR (${status})`;

    console.error(
      `\n🔴 [API ERROR] ${requestId}\n` +
        `┌─────────────────────────────────────────────────────────────\n` +
        `│ Timestamp:    ${timestamp}\n` +
        `│ Status:       ${status} ${error.response.statusText || ""}\n` +
        `│ URL:          ${config?.baseURL}${config?.url}\n` +
        `│ Duration:     ${duration}ms\n` +
        `│ Access:       ${accessStatus}\n` +
        `│ Message:      ${error.response.data?.message || error.message}\n` +
        `└─────────────────────────────────────────────────────────────`,
    );

    // Handle 401 Unauthorized - Token expired or invalid
    if (status === 401 && originalRequest && !originalRequest._retry) {
      if (isRefreshing) {
        console.log(
          `⏳ [TOKEN REFRESH] ${requestId} - Waiting for token refresh...`,
        );
        // Wait for the token refresh to complete
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            console.log(
              `✅ [TOKEN REFRESH] ${requestId} - Token refreshed, retrying request`,
            );
            if (originalRequest.headers && token) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return axiosClient(originalRequest);
          })
          .catch((err) => {
            console.error(`❌ [TOKEN REFRESH] ${requestId} - Refresh failed`);
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      console.log(
        `🔄 [TOKEN REFRESH] ${requestId} - Starting token refresh...`,
      );

      try {
        const newToken = await refreshAuthToken();
        console.log(
          `✅ [TOKEN REFRESH] ${requestId} - Token refreshed successfully`,
        );
        processQueue(null, newToken);

        if (originalRequest.headers && newToken) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
        }

        return axiosClient(originalRequest);
      } catch (refreshError) {
        console.error(
          `❌ [TOKEN REFRESH] ${requestId} - Refresh failed, logging out`,
        );
        processQueue(refreshError as Error, null);
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Handle 403 Forbidden
    if (status === 403) {
      console.error(
        `🚫 [ACCESS DENIED] No permission to access: ${error.config?.url}`,
      );
    }

    // Handle 404 Not Found
    if (status === 404) {
      console.error(`🔍 [NOT FOUND] Resource not found: ${error.config?.url}`);
    }

    // Handle 500 Internal Server Error
    if (status >= 500) {
      console.error(`💥 [SERVER ERROR] Server error at: ${error.config?.url}`);
    }

    // Format error response
    const apiError: ApiError = {
      message:
        error.response.data?.message ||
        error.message ||
        "Đã xảy ra lỗi không mong muốn",
      statusCode: status,
      errors: error.response.data?.errors,
    };

    return Promise.reject(apiError);
  },
);

export default axiosClient;
export { API_CONFIG };
export type { ApiError };
