# 🥋 Hướng Dẫn Sử Dụng Authentication với Redux Toolkit + Redux Persist

## Tổng Quan

Ứng dụng đã được tích hợp đầy đủ hệ thống xác thực (Authentication) với các tính năng:

- ✅ **Redux Toolkit** - Quản lý state hiện đại
- ✅ **Redux Persist** - Lưu trữ state vào AsyncStorage
- ✅ **Automatic Token Refresh** - Tự động làm mới token
- ✅ **Protected Routes** - Bảo vệ các route yêu cầu đăng nhập
- ✅ **Beautiful Login UI** - Giao diện đăng nhập chuyên nghiệp với màu đỏ-trắng

## Cấu Trúc Đã Tạo

### 1. Redux Store với Persist (`store/index.ts`)

```typescript
import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";

const persistConfig = {
  key: "root",
  version: 1,
  storage: AsyncStorage,
  whitelist: ["auth"], // Chỉ persist auth state
};
```

### 2. Auth Slice (`store/slices/authSlice.ts`)

**State Structure:**

```typescript
interface AuthState {
  user: UserLogin | null;
  accessToken: string | null;
  refreshToken: string | null;
  idDevice: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
```

**Actions:**

- `loginUser` - Đăng nhập với phoneNumber, password
- `logoutUser` - Đăng xuất và xóa token
- `refreshToken` - Làm mới access token
- `clearError` - Xóa error message
- `clearAuth` - Xóa toàn bộ auth state

**Selectors:**

- `selectAuth` - Lấy toàn bộ auth state
- `selectUser` - Lấy thông tin user
- `selectAccessToken` - Lấy access token
- `selectRefreshToken` - Lấy refresh token
- `selectIsAuthenticated` - Kiểm tra trạng thái đăng nhập
- `selectAuthLoading` - Kiểm tra loading
- `selectAuthError` - Lấy error message

### 3. Axios Client (`services/axiosClient.ts`)

**Features:**

- Tự động thêm `Authorization: Bearer <token>` vào header
- Tự động refresh token khi nhận 401
- Queue requests trong lúc refresh token
- Xử lý lỗi thống nhất

### 4. Authentication Service (`services/security/authenticationService.ts`)

```typescript
export const authenticationService = {
  login: (phoneNumber: string, password: string, idDevice: string),
  logout: (refreshToken: string),
  refresh: (refreshToken: string),
  getAccount: (),
};
```

### 5. Login Screen (`app/login.tsx`)

**Features:**

- Logo Taekwondo ở giữa
- Màu chủ đạo: Đỏ (#DC2626) và Trắng (#FFFFFF)
- Gradient background đẹp mắt
- Validation cho số điện thoại và mật khẩu
- Show/hide password
- Loading state trong khi đăng nhập
- Error handling với Alert

**Validation:**

- Số điện thoại: 10 số, bắt đầu bằng 03/05/07/08/09
- Mật khẩu: Tối thiểu 6 ký tự

## Cách Sử Dụng

### 1. Trong Components

```typescript
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  loginUser,
  logoutUser,
  selectUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
} from "@/store/slices/authSlice";

function MyComponent() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isLoading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);

  const handleLogin = async () => {
    try {
      await dispatch(
        loginUser({
          phoneNumber: "0901234567",
          password: "123456",
        }),
      ).unwrap();
      // Login thành công
    } catch (error) {
      // Login thất bại
    }
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      // Logout thành công
    } catch (error) {
      // Logout thất bại
    }
  };
}
```

### 2. API Calls với Authentication

```typescript
import axiosClient from "@/services/axiosClient";

// Token sẽ tự động được thêm vào header
const fetchData = async () => {
  try {
    const response = await axiosClient.get("/api/endpoint");
    return response.data;
  } catch (error) {
    console.error(error);
  }
};
```

### 3. Protected Routes

Root layout (`app/_layout.tsx`) đã được cấu hình để tự động điều hướng:

- **Chưa đăng nhập** → Redirect to `/login`
- **Đã đăng nhập** → Redirect to `/(tabs)`

## API Endpoints Backend

Đảm bảo backend của bạn có các endpoints sau:

### 1. Login

```
POST /api/v1/auth/login
Body: {
  phoneNumber: string,
  password: string,
  idDevice: string
}
Response: {
  user: UserLogin,
  accessToken: string,
  refreshToken: string,
  idDevice: string
}
```

### 2. Logout

```
POST /api/v1/auth/logout
Body: {
  refreshToken: string
}
```

### 3. Refresh Token

```
POST /api/v1/auth/refresh
Body: {
  refreshToken: string
}
Response: {
  user: UserLogin,
  accessToken: string,
  refreshToken: string,
  idDevice: string
}
```

### 4. Get Account

```
GET /api/v1/auth/account
Header: Authorization: Bearer <accessToken>
Response: {
  idAccount: string,
  status: UserStatus,
  role: string
}
```

## Environment Variables

Tạo file `.env` trong root directory:

```env
EXPO_PUBLIC_API_URL=http://localhost:8080/api/v1
EXPO_PUBLIC_APP_NAME=Taekwondo Manager
```

## UI/UX Design

### Màu Sắc

- **Primary Red**: `#DC2626` (red-600)
- **Dark Red**: `#B91C1C` (red-700)
- **Darker Red**: `#991B1B` (red-800)
- **White**: `#FFFFFF`
- **Light Red**: `#FEE2E2` (red-100)
- **Light Gray**: `#F9FAFB` (gray-50)
- **Text Gray**: `#6B7280` (gray-500)
- **Dark Text**: `#1F2937` (gray-800)

### Components

- **Input Fields**: Rounded corners (12px), Icon prefix, Error states
- **Login Button**: Gradient background, Shadow effect, Loading state
- **Logo Container**: Circular white background, Shadow effect
- **Form Card**: White background, Large shadow, Rounded corners (24px)

## Troubleshooting

### 1. Login không hoạt động

- Kiểm tra `EXPO_PUBLIC_API_URL` trong `.env`
- Kiểm tra backend đang chạy
- Xem console logs để debug

### 2. Token không tự động refresh

- Kiểm tra backend endpoint `/auth/refresh`
- Xem axios interceptor logs

### 3. Persist không hoạt động

- Clear app data và reinstall
- Kiểm tra AsyncStorage permissions

### 4. Navigation không đúng

- Kiểm tra `isAuthenticated` state
- Xem logs trong `app/_layout.tsx`

## Testing

```bash
# Start development server
npm start

# Test trên Android
npm run android

# Test trên iOS
npm run ios

# Test credentials (for backend mock)
Phone: 0901234567
Password: 123456
```

## Next Steps

1. ✅ **Hoàn thành**: Login, Logout, Token Management
2. 🔄 **Có thể thêm**:
   - Forgot Password screen
   - Change Password functionality
   - Biometric Authentication (Face ID/Touch ID)
   - Remember me checkbox
   - Social login (Google, Facebook)

## Support

Nếu gặp vấn đề, kiểm tra:

1. Redux DevTools để xem state changes
2. Network tab để xem API calls
3. Console logs để debug errors

---

**Lưu ý**: File này chỉ dùng cho development. Không commit sensitive data như tokens hoặc passwords.
