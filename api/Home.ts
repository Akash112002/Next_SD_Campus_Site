import axiosInstance from "@/lib/axios";
import { EndPoints } from "./constant";
export const getBannerApi = async () => {
  try {
    const response = await axiosInstance.get(EndPoints.Category);
    return response.data;
  } catch (error) {
    console.error("Error getting banner:", error);
    throw error;
  }
};
