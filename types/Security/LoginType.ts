import { UserLogin } from "./UserType";

export interface RefreshRequest {
  refreshToken: string;
}

// Frontend interface (camelCase)
export interface LoginRes {
  accessToken: string;
  refreshToken: string;
  idDevice: string;
  user: UserLogin;
}

// Backend response interface (snake_case)
export interface BackendLoginResponse {
  data: {
    access_token: string;
    refresh_token: string;
    idDevice: string;
    user: UserLogin;
  };
  error: string | null;
  message: string;
  statusCode: number;
}

// Transform backend response to frontend format
export const transformLoginResponse = (
  backendResponse: BackendLoginResponse,
): LoginRes => {
  return {
    accessToken: backendResponse.data.access_token,
    refreshToken: backendResponse.data.refresh_token,
    idDevice: backendResponse.data.idDevice,
    user: backendResponse.data.user,
  };
};
