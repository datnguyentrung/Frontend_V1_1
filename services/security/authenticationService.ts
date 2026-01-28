import {
  BackendLoginResponse,
  LoginRes,
  transformLoginResponse,
} from "@/types/Security/LoginType";
import axiosClient from "../axiosClient";

export const authenticationService = {
  login: async (
    phoneNumber: string,
    password: string,
    idDevice: string,
  ): Promise<{ data: LoginRes }> => {
    const response = await axiosClient.post<BackendLoginResponse>(
      "/auth/login",
      {
        phoneNumber,
        password,
        idDevice,
      },
    );

    // Transform backend response to frontend format
    const transformedData = transformLoginResponse(response.data);

    return { data: transformedData };
  },

  logout: async (refreshToken: string) => {
    return axiosClient.post("/auth/logout", { refreshToken });
  },

  refresh: async (refreshToken: string): Promise<{ data: LoginRes }> => {
    const response = await axiosClient.post<BackendLoginResponse>(
      "/auth/refresh",
      { refreshToken },
    );

    // Transform backend response to frontend format
    const transformedData = transformLoginResponse(response.data);

    return { data: transformedData };
  },

  getAccount: () => {
    return axiosClient.get("/auth/account");
  },
};
