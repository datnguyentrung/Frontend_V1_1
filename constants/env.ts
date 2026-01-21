/**
 * Environment configuration
 * Sử dụng EXPO_PUBLIC_ prefix để expose variables cho client
 * @see https://docs.expo.dev/guides/environment-variables/
 */

export const ENV = {
  API_URL: process.env.EXPO_PUBLIC_API_URL || "http://localhost:8080/api/v1",
  APP_NAME: process.env.EXPO_PUBLIC_APP_NAME || "Taekwondo Manager",
} as const;

// Type-safe environment variables
export type EnvConfig = typeof ENV;
