// Example: Using Redux in a component
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  loginUser,
  logoutUser,
  selectIsAuthenticated,
  selectUser,
} from "@/store/slices/authSlice";
import React from "react";
import { Button, Text, View } from "react-native";

export function ExampleAuthComponent() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const handleLogin = async () => {
    try {
      await dispatch(
        loginUser({
          email: "test@example.com",
          password: "password123",
        }),
      ).unwrap();
      console.log("Login successful!");
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      console.log("Logout successful!");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      {isAuthenticated ? (
        <>
          <Text>Welcome, {user?.name}!</Text>
          <Text>Email: {user?.email}</Text>
          <Button title="Logout" onPress={handleLogout} />
        </>
      ) : (
        <>
          <Text>Please login</Text>
          <Button title="Login" onPress={handleLogin} />
        </>
      )}
    </View>
  );
}
