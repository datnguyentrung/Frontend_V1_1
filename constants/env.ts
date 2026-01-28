/**
 * Environment configuration
 * Sử dụng EXPO_PUBLIC_ prefix để expose variables cho client
 * @see https://docs.expo.dev/guides/environment-variables/
 */

export const ENV = {
  API_URL: process.env.EXPO_PUBLIC_API_URL || "http://localhost:8080/api/v1",
  APP_NAME: process.env.EXPO_PUBLIC_APP_NAME || "Taekwondo Manager",
} as const;

// Log environment on load
console.log("\n🔧 === ENVIRONMENT CONFIG ===");
console.log("API_URL:", ENV.API_URL);
console.log("APP_NAME:", ENV.APP_NAME);
console.log("============================\n");

// Type-safe environment variables
export type EnvConfig = typeof ENV;
