# 🚀 Quick Start Guide - Authentication

## Bước 1: Cài đặt Dependencies ✅

```bash
npm install redux-persist
```

## Bước 2: Cấu hình Environment

Đảm bảo file `.env` có nội dung:

```env
EXPO_PUBLIC_API_URL=http://localhost:8080/api/v1
EXPO_PUBLIC_APP_NAME=Taekwondo Manager
```

**Lưu ý**: Thay `localhost` bằng IP máy backend nếu test trên thiết bị thật:

- Windows: Chạy `ipconfig` → Lấy IPv4 Address
- Mac/Linux: Chạy `ifconfig` → Lấy inet address
- Example: `EXPO_PUBLIC_API_URL=http://192.168.1.100:8080/api/v1`

## Bước 3: Khởi chạy App

```bash
# Start Expo development server
npm start

# Hoặc
npx expo start
```

## Bước 4: Test Login

### Credentials mẫu (tùy backend):

```
Số điện thoại: 0901234567
Mật khẩu: 123456
```

### Flow:

1. App khởi động → Kiểm tra auth state
2. Chưa đăng nhập → Redirect to `/login`
3. Nhập credentials → Click "Đăng Nhập"
4. Loading... → API call
5. Success → Save tokens → Redirect to `/(tabs)`
6. Đã đăng nhập → Có thể sử dụng app

## Bước 5: Test Logout

1. Vào tab Profile
2. Click "Đăng xuất"
3. Confirm dialog
4. Logout → Clear tokens → Redirect to `/login`

## Bước 6: Test Token Persistence

1. Đăng nhập thành công
2. Close app completely (force quit)
3. Reopen app
4. Vẫn đăng nhập → Tokens được persist

## 🧪 Testing Checklist

- [ ] Login với credentials đúng
- [ ] Login với credentials sai
- [ ] Validation số điện thoại (phải 10 số, bắt đầu 03/05/07/08/09)
- [ ] Validation mật khẩu (tối thiểu 6 ký tự)
- [ ] Show/hide password
- [ ] Loading state
- [ ] Error messages
- [ ] Navigate sau login
- [ ] Logout
- [ ] Token persist
- [ ] Auto refresh token (test với token hết hạn)

## 🐛 Common Issues & Solutions

### Issue 1: "Network Error"

**Nguyên nhân**: Backend không chạy hoặc URL sai
**Giải pháp**:

- Kiểm tra backend đang chạy
- Test endpoint bằng Postman/curl
- Kiểm tra EXPO_PUBLIC_API_URL

### Issue 2: "Không thể lấy ID thiết bị"

**Nguyên nhân**: Expo Application module chưa cài
**Giải pháp**:

```bash
npx expo install expo-application
```

### Issue 3: Login thành công nhưng không navigate

**Nguyên nhân**: Router hoặc auth state issue
**Giải pháp**:

- Check Redux DevTools
- Xem console logs
- Kiểm tra `isAuthenticated` state

### Issue 4: Token không persist

**Nguyên nhân**: AsyncStorage issue
**Giải pháp**:

```bash
# Clear cache và reinstall
npm start -- --clear

# Hoặc xóa app khỏi device và reinstall
```

### Issue 5: TypeScript errors

**Nguyên nhân**: Type mismatch
**Giải pháp**:

```bash
# Restart TypeScript server trong VS Code
Ctrl+Shift+P → TypeScript: Restart TS Server
```

## 📱 Test trên Device/Emulator

### Android Emulator:

```bash
npm run android
```

### iOS Simulator (Mac only):

```bash
npm run ios
```

### Physical Device:

1. Install Expo Go app
2. Scan QR code từ terminal
3. Test như bình thường

**Note**: Với physical device, đảm bảo:

- Device và máy dev cùng WiFi
- Backend URL dùng IP address, không dùng localhost

## 🎯 Validation Rules

### Số điện thoại:

- Định dạng: 0XXXXXXXXX (10 số)
- Đầu số hợp lệ: 03, 05, 07, 08, 09
- Examples:
  - ✅ 0901234567
  - ✅ 0345678901
  - ❌ 1234567890 (không bắt đầu bằng 0)
  - ❌ 090123456 (thiếu 1 số)

### Mật khẩu:

- Tối thiểu: 6 ký tự
- Examples:
  - ✅ 123456
  - ✅ password123
  - ❌ 12345 (chỉ 5 ký tự)

## 🔐 API Endpoints Expected

Backend cần implement các endpoints sau:

```typescript
// 1. Login
POST /api/v1/auth/login
Content-Type: application/json

Request:
{
  "phoneNumber": "0901234567",
  "password": "123456",
  "idDevice": "unique-device-id-from-expo"
}

Response: 200 OK
{
  "user": {
    "idAccount": "0901234567",
    "status": "ACTIVE",
    "role": "COACH",
    "startDate": "2026-01-27"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "idDevice": "unique-device-id-from-expo"
}

// 2. Logout
POST /api/v1/auth/logout
Content-Type: application/json

Request:
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

Response: 200 OK

// 3. Refresh Token
POST /api/v1/auth/refresh
Content-Type: application/json

Request:
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

Response: 200 OK
{
  "user": { ... },
  "accessToken": "new-access-token",
  "refreshToken": "new-refresh-token",
  "idDevice": "unique-device-id"
}

// 4. Get Account
GET /api/v1/auth/account
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "idAccount": "0901234567",
  "status": "ACTIVE",
  "role": "COACH"
}
```

## 📊 Redux State Structure

```typescript
// Auth State
{
  auth: {
    user: {
      idAccount: "0901234567",
      status: "ACTIVE",
      role: "COACH",
      startDate: "2026-01-27"
    },
    accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    idDevice: "unique-device-id",
    isAuthenticated: true,
    isLoading: false,
    error: null
  }
}
```

## 🎨 UI Screenshots (Mô tả)

### Login Screen:

```
┌─────────────────────────────┐
│  [Gradient Red Background]  │
│                             │
│      ⚪ [Logo Circle]        │
│      🥋 Logo Image          │
│                             │
│       TAEKWONDO             │
│    Quản Lý Võ Đường        │
│                             │
│  ┌───────────────────────┐ │
│  │ 🔓 Đăng Nhập          │ │
│  │                       │ │
│  │ 📞 [Số điện thoại]   │ │
│  │ 🔒 [Mật khẩu] 👁     │ │
│  │                       │ │
│  │   Quên mật khẩu?      │ │
│  │                       │ │
│  │  [ĐĂNG NHẬP] 🔴      │ │
│  └───────────────────────┘ │
│                             │
│  © 2026 Taekwondo Manager   │
└─────────────────────────────┘
```

## 💻 Code Usage Examples

### 1. Login trong Component:

```typescript
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  loginUser,
  selectAuthLoading,
  selectAuthError,
} from "@/store/slices/authSlice";

function LoginComponent() {
  const dispatch = useAppDispatch();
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
      // Success
    } catch (err) {
      // Error
    }
  };
}
```

### 2. Check Authentication:

```typescript
import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated, selectUser } from "@/store/slices/authSlice";

function MyComponent() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectUser);

  if (!isAuthenticated) {
    return <Text>Please login</Text>;
  }

  return <Text>Welcome {user?.idAccount}</Text>;
}
```

### 3. Logout:

```typescript
import { useAppDispatch } from "@/store/hooks";
import { logoutUser } from "@/store/slices/authSlice";

function LogoutButton() {
  const dispatch = useAppDispatch();

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      // Navigate to login
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Button onPress={handleLogout}>
      Logout
    </Button>
  );
}
```

### 4. Protected API Call:

```typescript
import axiosClient from "@/services/axiosClient";

// Token tự động thêm vào header
async function fetchProtectedData() {
  try {
    const response = await axiosClient.get("/protected/endpoint");
    return response.data;
  } catch (error) {
    console.error(error);
  }
}
```

## 📞 Support

Nếu gặp vấn đề:

1. Check [AUTH_GUIDE.md](./AUTH_GUIDE.md) - Full documentation
2. Check [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - Overview
3. Check console logs và errors
4. Use Redux DevTools để debug state

---

**Ready to Test!** 🎉
