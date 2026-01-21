import axiosClient from "../axiosClient";

export const authenticationService = {
  login: (username: string, password: string) => {
    const idDevice: string = "Iphone 16 Pro Max";
    return axiosClient.post("/auth/login", { username, password, idDevice });
  },
  logout: () => {
    return axiosClient.post("/auth/logout");
  },
  getProfile: () => {
    return axiosClient.get("/auth/profile");
  },
};
