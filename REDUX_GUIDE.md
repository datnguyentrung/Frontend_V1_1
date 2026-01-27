# Hướng dẫn sử dụng Redux Toolkit

## 📚 Mục lục

1. [Giới thiệu](#giới-thiệu)
2. [Cấu trúc thư mục](#cấu-trúc-thư-mục)
3. [Cách sử dụng cơ bản](#cách-sử-dụng-cơ-bản)
4. [Ví dụ thực tế](#ví-dụ-thực-tế)
5. [Best Practices](#best-practices)

---

## Giới thiệu

Redux Toolkit là cách chính thức để viết Redux logic hiện đại. Nó đơn giản hóa việc cấu hình store và giảm boilerplate code.

### Các tính năng chính:

- ✅ **configureStore**: Tự động kết hợp reducers và thêm middleware
- ✅ **createSlice**: Tạo actions và reducers cùng một lúc
- ✅ **createAsyncThunk**: Xử lý các async operations dễ dàng
- ✅ **TypeScript support**: Hỗ trợ TypeScript out-of-the-box

---

## Cấu trúc thư mục

```
store/
├── index.ts              # Store configuration
├── hooks.ts             # Typed hooks (useAppDispatch, useAppSelector)
└── slices/
    ├── authSlice.ts     # Authentication state
    └── attendanceSlice.ts  # Attendance state
```

---

## Cách sử dụng cơ bản

### 1️⃣ Import hooks

Luôn sử dụng typed hooks thay vì hooks gốc từ react-redux:

```typescript
import { useAppDispatch, useAppSelector } from "@/store/hooks";
```

### 2️⃣ Đọc state từ store

Sử dụng `useAppSelector` để đọc state:

```typescript
import { useAppSelector } from '@/store/hooks';
import { selectUser, selectIsAuthenticated } from '@/store/slices/authSlice';

function MyComponent() {
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  // Hoặc lấy toàn bộ state
  const auth = useAppSelector((state) => state.auth);

  return <Text>{user?.name}</Text>;
}
```

### 3️⃣ Dispatch actions

#### A. Synchronous actions (actions đồng bộ)

```typescript
import { useAppDispatch } from '@/store/hooks';
import { clearError, updateUser } from '@/store/slices/authSlice';

function MyComponent() {
  const dispatch = useAppDispatch();

  // Clear error
  const handleClearError = () => {
    dispatch(clearError());
  };

  // Update user
  const handleUpdateUser = () => {
    dispatch(updateUser({ name: 'New Name' }));
  };

  return <Button onPress={handleClearError}>Clear Error</Button>;
}
```

#### B. Asynchronous actions (async thunks)

```typescript
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginUser, selectAuthLoading, selectAuthError } from '@/store/slices/authSlice';

function LoginScreen() {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);

  const handleLogin = async () => {
    try {
      // Dispatch async thunk
      const result = await dispatch(loginUser({
        email: 'user@example.com',
        password: 'password123'
      })).unwrap();

      // Success - result chứa data
      console.log('Login successful:', result);

    } catch (error) {
      // Error handling
      console.error('Login failed:', error);
    }
  };

  return (
    <View>
      {isLoading && <ActivityIndicator />}
      {error && <Text>{error}</Text>}
      <Button onPress={handleLogin}>Login</Button>
    </View>
  );
}
```

---

## Ví dụ thực tế

### 📝 Ví dụ 1: Authentication Flow

```typescript
// components/LoginForm.tsx
import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginUser, selectAuthLoading, selectAuthError } from '@/store/slices/authSlice';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);

  const handleLogin = async () => {
    try {
      await dispatch(loginUser({ email, password })).unwrap();
      // Navigate to home screen after successful login
    } catch (err) {
      // Error is already in state
      console.error('Login failed');
    }
  };

  return (
    <View>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {error && <Text style={{ color: 'red' }}>{error}</Text>}

      <Button
        title={isLoading ? 'Loading...' : 'Login'}
        onPress={handleLogin}
        disabled={isLoading}
      />
    </View>
  );
}
```

### 📝 Ví dụ 2: Hiển thị thông tin user

```typescript
// components/UserProfile.tsx
import React from 'react';
import { View, Text, Button } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectUser, selectIsAuthenticated, logoutUser } from '@/store/slices/authSlice';

export function UserProfile() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      // Navigate to login screen
    } catch (err) {
      console.error('Logout failed');
    }
  };

  if (!isAuthenticated) {
    return <Text>Please login</Text>;
  }

  return (
    <View>
      <Text>Name: {user?.name}</Text>
      <Text>Email: {user?.email}</Text>
      <Text>Role: {user?.role}</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}
```

### 📝 Ví dụ 3: Attendance Management

```typescript
// components/AttendanceScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchAttendanceSessions,
  updateAttendanceStatus,
  selectSessions,
  selectAttendanceLoading,
  type Student
} from '@/store/slices/attendanceSlice';

export function AttendanceScreen() {
  const dispatch = useAppDispatch();
  const sessions = useAppSelector(selectSessions);
  const isLoading = useAppSelector(selectAttendanceLoading);

  // Load data khi component mount
  useEffect(() => {
    dispatch(fetchAttendanceSessions({ classId: '101' }));
  }, [dispatch]);

  const handleMarkAttendance = async (
    sessionId: string,
    studentId: string,
    status: Student['status']
  ) => {
    try {
      await dispatch(updateAttendanceStatus({
        sessionId,
        studentId,
        status
      })).unwrap();

      console.log('Attendance updated');
    } catch (err) {
      console.error('Failed to update attendance');
    }
  };

  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  return (
    <FlatList
      data={sessions}
      keyExtractor={(item) => item.id}
      renderItem={({ item: session }) => (
        <View>
          <Text>{session.className}</Text>
          <Text>{session.date}</Text>

          {session.students.map((student) => (
            <View key={student.id}>
              <Text>{student.name} - {student.status}</Text>
              <Button
                title="Present"
                onPress={() => handleMarkAttendance(
                  session.id,
                  student.id,
                  'present'
                )}
              />
              <Button
                title="Absent"
                onPress={() => handleMarkAttendance(
                  session.id,
                  student.id,
                  'absent'
                )}
              />
            </View>
          ))}
        </View>
      )}
    />
  );
}
```

### 📝 Ví dụ 4: Sử dụng filters

```typescript
// components/AttendanceFilter.tsx
import React from 'react';
import { View, Button } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setFilters, clearFilters, selectFilters } from '@/store/slices/attendanceSlice';

export function AttendanceFilter() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);

  const handleSetClassFilter = (classId: string) => {
    dispatch(setFilters({ classId }));
  };

  const handleSetDateRange = (start: string, end: string) => {
    dispatch(setFilters({
      dateRange: { start, end }
    }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <View>
      <Button
        title="Filter by Class 101"
        onPress={() => handleSetClassFilter('101')}
      />
      <Button
        title="Filter by This Week"
        onPress={() => handleSetDateRange('2026-01-20', '2026-01-27')}
      />
      <Button
        title="Clear Filters"
        onPress={handleClearFilters}
      />
    </View>
  );
}
```

---

## Best Practices

### ✅ 1. Luôn sử dụng typed hooks

```typescript
// ✅ ĐÚNG
import { useAppDispatch, useAppSelector } from "@/store/hooks";

// ❌ SAI
import { useDispatch, useSelector } from "react-redux";
```

### ✅ 2. Sử dụng selectors

```typescript
// ✅ ĐÚNG - Sử dụng selector đã định nghĩa
const user = useAppSelector(selectUser);

// ✅ CŨNG ĐƯỢC - Inline selector cho logic đơn giản
const userName = useAppSelector((state) => state.auth.user?.name);

// ❌ NÊN TRÁNH - Lấy toàn bộ state khi chỉ cần một phần
const auth = useAppSelector((state) => state.auth);
const userName = auth.user?.name;
```

### ✅ 3. Handle loading và error states

```typescript
function MyComponent() {
  const isLoading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  // Render normal content
  return <Content />;
}
```

### ✅ 4. Sử dụng .unwrap() cho async thunks

```typescript
// ✅ ĐÚNG - Dễ handle error với try/catch
try {
  const result = await dispatch(loginUser(credentials)).unwrap();
  // Success handling
} catch (error) {
  // Error handling
}

// ❌ KHÓ HƠN - Phải check action.type
const action = await dispatch(loginUser(credentials));
if (loginUser.fulfilled.match(action)) {
  // Success
} else {
  // Error
}
```

### ✅ 5. Tạo custom selectors cho logic phức tạp

```typescript
// store/slices/attendanceSlice.ts
export const selectAttendanceStats = (state: {
  attendance: AttendanceState;
}) => {
  const sessions = state.attendance.sessions;

  return {
    total: sessions.length,
    completed: sessions.filter((s) => s.isCompleted).length,
    pending: sessions.filter((s) => !s.isCompleted).length,
  };
};

// Component
const stats = useAppSelector(selectAttendanceStats);
console.log(stats.total, stats.completed, stats.pending);
```

### ✅ 6. Không mutate state trực tiếp ngoài reducers

```typescript
// ❌ SAI - Không được mutate state
const user = useAppSelector(selectUser);
user.name = "New Name"; // KHÔNG BAO GIỜ LÀM THẾ NÀY!

// ✅ ĐÚNG - Dispatch action để update
dispatch(updateUser({ name: "New Name" }));
```

### ✅ 7. Tổ chức code theo features

```
store/
└── slices/
    ├── authSlice.ts       # Tất cả logic về auth
    ├── attendanceSlice.ts # Tất cả logic về attendance
    ├── scheduleSlice.ts   # Tất cả logic về schedule
    └── profileSlice.ts    # Tất cả logic về profile
```

---

## 🎯 Các khái niệm quan trọng

### Slice

Một slice là một collection của Redux logic cho một feature cụ thể. Mỗi slice tự động tạo ra:

- Actions
- Reducers
- Selectors (do bạn định nghĩa)

### Reducer

Function xử lý state updates dựa trên actions được dispatch.

### Action

Object mô tả "điều gì đã xảy ra" trong app. Actions được dispatch để trigger state changes.

### Selector

Function để lấy data từ Redux state. Giúp components không phụ thuộc vào structure của state.

### Thunk

Function xử lý async logic. Redux Toolkit sử dụng `createAsyncThunk` để tạo thunks dễ dàng.

---

## 🔧 Tạo slice mới

Khi bạn cần tạo một slice mới, follow template này:

```typescript
// store/slices/yourSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

// 1. Define types
interface YourState {
  data: any[];
  isLoading: boolean;
  error: string | null;
}

// 2. Initial state
const initialState: YourState = {
  data: [],
  isLoading: false,
  error: null,
};

// 3. Async thunks
export const fetchData = createAsyncThunk(
  "yourSlice/fetchData",
  async (params: any, { rejectWithValue }) => {
    try {
      // API call
      const response = await api.getData(params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

// 4. Create slice
const yourSlice = createSlice({
  name: "yourSlice",
  initialState,
  reducers: {
    // Sync actions
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Async actions
    builder
      .addCase(fetchData.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

// 5. Export actions
export const { clearError } = yourSlice.actions;

// 6. Export selectors
export const selectData = (state: { yourSlice: YourState }) =>
  state.yourSlice.data;
export const selectLoading = (state: { yourSlice: YourState }) =>
  state.yourSlice.isLoading;

// 7. Export reducer
export default yourSlice.reducer;
```

Sau đó thêm vào store:

```typescript
// store/index.ts
import yourReducer from "./slices/yourSlice";

export const store = configureStore({
  reducer: {
    // ... existing reducers
    yourSlice: yourReducer,
  },
});
```

---

## 📖 Tài liệu tham khảo

- [Redux Toolkit Official Docs](https://redux-toolkit.js.org/)
- [React Redux Hooks](https://react-redux.js.org/api/hooks)
- [TypeScript Quick Start](https://redux-toolkit.js.org/tutorials/typescript)

---

## ❓ Câu hỏi thường gặp

**Q: Khi nào nên dùng Redux?**
A: Dùng Redux khi bạn có state cần share giữa nhiều components ở nhiều nơi trong app, hoặc khi logic update state phức tạp.

**Q: Redux vs Context API?**
A: Context API tốt cho static data. Redux tốt hơn cho data thay đổi thường xuyên và cần track history.

**Q: Có cần dùng Redux Toolkit không?**
A: Có! Redux Toolkit là cách official và recommended để viết Redux code. Nó giảm boilerplate và easier to use.

**Q: Performance có bị ảnh hưởng không?**
A: Redux rất optimized. Chỉ components subscribe vào phần state thay đổi mới re-render.

---

✨ **Happy Coding!**
