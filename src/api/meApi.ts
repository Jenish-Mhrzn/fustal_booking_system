import axios from "axios";
import axiosInstance from "./axiosInstance";

export const meApi = async () => {
  try {
    const response = await axiosInstance.get("/me");
    return response.data;
  } catch (err) {
    console.log(err);
  }
};
