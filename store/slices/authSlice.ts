import { authenticationService } from "@/services/security/authenticationService";
import { UserLogin } from "@/types/Security/UserType";
import { getDeviceId } from "@/utils/diviceInfo";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../index";

// Define types for auth state
interface AuthState {
  user: UserLogin | null;
  accessToken: string | null;
  refreshToken: string | null;
  idDevice: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Initial state
const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  idDevice: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

// Async thunks
export const loginUser = createAsyncThunk(
  "auth/login",
  async (
    credentials: { phoneNumber: string; password: string },
    { rejectWithValue },
  ) => {
    try {
      // Get device ID
      const idDevice = await getDeviceId();
      if (!idDevice) {
        throw new Error("Không thể lấy ID thiết bị");
      }

      console.log("Device ID:", idDevice);
      console.log("Logging in with:", credentials.phoneNumber);
      console.log("Password:", credentials.password);

      const response = await authenticationService.login(
        credentials.phoneNumber,
        credentials.password,
        idDevice,
      );

      console.log("Login response:", response.data);

      // authenticationService already transforms the response to LoginRes format
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Đăng nhập thất bại",
      );
    }
  },
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as RootState;
      const refreshToken = state.auth.refreshToken;

      if (refreshToken) {
        await authenticationService.logout(refreshToken);
      }

      return null;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Đăng xuất thất bại",
      );
    }
  },
);

// Create slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Synchronous actions
    clearError: (state) => {
      state.error = null;
    },
    updateUser: (state, action: PayloadAction<Partial<UserLogin>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    setTokens: (
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string }>,
    ) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
    },
    clearAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.idDevice = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.idDevice = action.payload.idDevice;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      });

    // Logout
    builder
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.idDevice = null;
        state.isAuthenticated = false;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        // Still clear auth even if logout fails
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.idDevice = null;
        state.isAuthenticated = false;
      });
  },
});

// Export actions
export const { clearError, updateUser, setTokens, clearAuth } =
  authSlice.actions;

// Export selectors
export const selectAuth = (state: RootState) => state.auth;
export const selectUser = (state: RootState) => state.auth.user;
export const selectAccessToken = (state: RootState) => state.auth.accessToken;
export const selectRefreshToken = (state: RootState) => state.auth.refreshToken;
export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;
export const selectAuthLoading = (state: RootState) => state.auth.isLoading;
export const selectAuthError = (state: RootState) => state.auth.error;

// Export reducer
export default authSlice.reducer;
