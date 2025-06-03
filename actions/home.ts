import { getBannerApi, getCatApi, getAllTeachersApi, getAllTestimonalApi, signupApi, verifyOtpApi } from "@/api/Home";

export async function getBanner() {
  const bannerInfo = await getBannerApi();
  // console.log(bannerInfo);
  return bannerInfo?.data;
}

export async function getCat() {
  const bannerInfo = await getCatApi();
  // console.log(bannerInfo);
  return bannerInfo?.data;
}

export async function getAllTeachers({limit}:{limit: number}) {
  const teachersInfo = await getAllTeachersApi({limit:limit});
  return teachersInfo?.data;
}

export async function getAllTestimonal() {
  const testimonalInfo = await getAllTestimonalApi();
  return testimonalInfo?.data;
}

export async function signup(userDetails:any) {
  const signupInfo = await signupApi(userDetails);
  return signupInfo;
  
}

export async function verifyOtp(otp:any) {
  const otpInfo = await verifyOtpApi(otp);
  return otpInfo;
}
