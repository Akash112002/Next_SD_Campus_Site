import axiosInstance from "@/lib/axios";
import { EndPoints } from "./constant";
import { error } from "console";
export const getBannerApi = async () => {
  try {
    const response = await axiosInstance.get("webContains/getBanner");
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

export const getAllTeachersApi = async ({limit}:{limit: number}) => {
  try{
    const response = await axiosInstance.get(`webContains/getAllStaff?limit=${limit}`);
    return response.data;
  }catch(error){
    console.log("Error getting teachers:",error);
    throw error;
  }
}

export const getAllTestimonalApi = async () => {
  try{
    const response = await axiosInstance.get("webContains/getAllTestimonal");
    return response.data;
  }catch(error){
    console.log("Error getting testimonal:",error);
    throw error;
  }
}

export const signupApi = async (userDetails:any) => {
  try{
    const response = await axiosInstance.post("webContains/signup",userDetails);
    return response.data;
  }catch(error){
    console.log("Error while signup:",error);
    throw error;
  }
}

export const verifyOtpApi = async (otp:any) => {
  try{
    const response = await axiosInstance.post("webContains/verifyOtp",otp);
    return response.data;
  }catch(error){
    console.log("Error while login :", error)
  }
}


