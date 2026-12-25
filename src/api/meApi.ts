import axiosInstance from "./axiosInstance";

export const meApi = async () => {
  const response = await axiosInstance.get("/me");
  return response.data.user;
};
