import axiosInstance from "./axiosInstance";
import type { User } from "../types/user";

export const meApi = async (): Promise<User | null> => {
  const response = await axiosInstance.get("/me");
  const data = response.data;

  if (data && typeof data === "object" && "id" in data && "role" in data) {
    return data as User;
  }

  return null;
};
