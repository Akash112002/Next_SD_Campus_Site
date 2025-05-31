import axiosInstance from "@/lib/axios";
import { EndPoints } from "./constant";
export const getBannerApi = async () => {
  try {
    const response = await axiosInstance.get("webContains/getAllCategory");
    return response.data;
  } catch (error) {
    console.error("Error getting banner:", error);
    throw error;
  }
};

export const getCatApi = async () => {
  try {
    const response = await axiosInstance.get("webContains/getAllCategory");
    return response.data;
  } catch (error) {
    console.error("Error getting banner:", error);
    throw error;
  }
};
