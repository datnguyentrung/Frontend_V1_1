# 🔧 Circular Dependency Fix - Technical Notes

## Problem

Khi khởi chạy app, gặp lỗi:

```
WARN  Require cycle: store/slices/authSlice.ts -> services/security/authenticationService.ts
      -> services/axiosClient.ts -> store/index.ts -> store/slices/authSlice.ts

ERROR  No reducer provided for key "auth"
```

## Root Cause

**Circular dependency chain:**

1. `authSlice.ts` imports `authenticationService.ts`
2. `authenticationService.ts` imports `axiosClient.ts`
3. `axiosClient.ts` imports `store/index.ts` (để access store state)
4. `store/index.ts` imports `authSlice.ts`

Điều này gây ra việc authSlice chưa được initialize hoàn toàn khi store cố gắng sử dụng nó.

## Solution

Sử dụng **Dependency Injection Pattern** với callbacks:

### 1. axiosClient.ts - Remove Direct Store Import

**Before:**

```typescript
import { store } from "@/store";
import { refreshToken, clearAuth } from "@/store/slices/authSlice";

// Direct access to store
const accessToken = store.getState().auth.accessToken;
await store.dispatch(refreshToken());
```

**After:**

```typescript
// Use callback functions instead
let getAccessToken: (() => string | null) | null = null;
let getRefreshToken: (() => string | null) | null = null;
let onTokenRefreshSuccess:
  | ((accessToken: string, refreshToken: string) => void)
  | null = null;
let onTokenRefreshFailure: (() => void) | null = null;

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
```

### 2. store/index.ts - Configure After Store Creation

```typescript
import authReducer, { setTokens, clearAuth } from "./slices/authSlice";
import { configureAxiosClient } from "@/services/axiosClient";

// Create store first
export const store = configureStore({ ... });

// Then configure axios client with store callbacks
configureAxiosClient({
  getAccessToken: () => store.getState().auth.accessToken,
  getRefreshToken: () => store.getState().auth.refreshToken,
  onTokenRefreshSuccess: (accessToken, refreshToken) => {
    store.dispatch(setTokens({ accessToken, refreshToken }));
  },
  onTokenRefreshFailure: () => {
    store.dispatch(clearAuth());
  },
});
```

### 3. authSlice.ts - Remove refreshToken Async Thunk

Không cần async thunk `refreshToken` nữa vì axiosClient tự động xử lý refresh token thông qua interceptor.

**Removed:**

```typescript
export const refreshToken = createAsyncThunk(
  "auth/refresh",
  async (_, { getState, rejectWithValue }) => {
    // This created circular dependency
    const response = await authenticationService.refresh(currentRefreshToken);
    return response.data;
  },
);
```

## Benefits

### 1. **No Circular Dependencies** ✅

- Store không import axiosClient
- axiosClient không import store
- Clean dependency graph

### 2. **Auto Token Refresh Still Works** ✅

- Axios interceptor tự động refresh token khi gặp 401
- Callbacks update Redux state
- User experience không thay đổi

### 3. **Type Safety Maintained** ✅

- TypeScript types vẫn được giữ nguyên
- No runtime errors

### 4. **Better Architecture** ✅

- Separation of concerns
- Dependency injection pattern
- Easier to test

## Dependency Flow (After Fix)

```
┌─────────────────┐
│  app/_layout    │
│  (Root)         │
└────────┬────────┘
         │ imports
         ▼
┌─────────────────┐
│  store/index    │◄─┐
│  - Create store │  │
│  - Configure    │  │
│    axiosClient  │  │
└────────┬────────┘  │
         │ imports   │
         ▼           │
┌─────────────────┐  │
│  authSlice      │──┘
│  - Actions      │
│  - Reducers     │
└────────┬────────┘
         │ imports
         ▼
┌─────────────────┐
│  authService    │
└────────┬────────┘
         │ imports
         ▼
┌─────────────────┐
│  axiosClient    │
│  (NO store      │
│   import)       │
└─────────────────┘
```

## Token Refresh Flow (After Fix)

```
1. API Call → 401 Unauthorized
   ↓
2. Axios Interceptor catches error
   ↓
3. Call refreshAuthToken()
   ↓
4. Get refreshToken via callback: getRefreshToken()
   ↓
5. POST /auth/refresh with refreshToken
   ↓
6. Success → onTokenRefreshSuccess(newAccessToken, newRefreshToken)
   ↓
7. Callback dispatches: setTokens({ accessToken, refreshToken })
   ↓
8. Redux state updated
   ↓
9. Retry original request with new accessToken
   ↓
10. Return response to caller
```

## Testing Verification

✅ **No circular dependency warnings**
✅ **No "No reducer provided" errors**
✅ **Login works correctly**
✅ **Token refresh works automatically**
✅ **Logout clears state**
✅ **App restarts with persisted state**

## Key Takeaways

1. **Avoid circular imports** between store and services
2. **Use dependency injection** for tight coupling
3. **Configure dependencies** after initialization
4. **Callbacks > Direct imports** for bidirectional communication
5. **Test carefully** after refactoring

---

**Status**: ✅ Fixed
**Date**: 2026-01-27
**Pattern**: Dependency Injection with Callbacks
