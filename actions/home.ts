import { getBannerApi, getCatApi, getAllTeachersApi, getAllTestimonalApi, signupApi, verifyOtpApi, getAllBatchesApi, 
  getFAQsApi, getBatchPlanApi, 
  getSubjectDetailsOfBatchApi,
  getAllNotificationsApi,
  getBatchDetailsBySlugApi,
  getLecturesByBatchSlugApi,
  getRecommendedCoursesApi,
  getMyCoursesApi,
  getShortVideosApi,
  getFreeCoursesApi,
  verifyCouponApi,
  initiateCoursePaymentApi,
  getMyProfileApi,
  getLectureByIdApi,
  getTodayClassesApi,
  getMyCoursesByBatchApi,
  getSubjectOfBatchApi,
  getBatchDoubtsApi,
  getQuizzDetailsByBatchIdApi} from "@/api/Home";
import axios from "axios";
import { Eclipse } from "lucide-react";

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

export async function getAllBatches(batchDetails:any){
  const batchInfo = await getAllBatchesApi(batchDetails);
  return batchInfo?.data;
}

export async function getFAQs(paramDetails:any) {
  const faqsInfo = await getFAQsApi(paramDetails);
  return faqsInfo?.data;
}

export async function getBatchPlan(paramDetails:any) {
  const batchPlanInfo = await getBatchPlanApi(paramDetails);
  return batchPlanInfo?.data;
}

export async function getSubjectDetailsOfBatch(paramDetails:any) {
  const subjectDetailsInfo = await getSubjectDetailsOfBatchApi(paramDetails);
  return subjectDetailsInfo?.data;

}

export async function getAllNotifications() {
  const notificationInfo = await getAllNotificationsApi();
  return notificationInfo?.data;
}

export async function getBatchDetailsBySlug(paramDetails:any) {
  const batchDetailsInfo = await getBatchDetailsBySlugApi(paramDetails);
  return batchDetailsInfo?.data;
}

export async function getLecturesByBatchSlug(paramDetails:any) {
  const lectureInfo = await getLecturesByBatchSlugApi(paramDetails);
  return lectureInfo?.data;
}

export async function getRecommendedCourses(){
  const recommendedCoursesInfo = await getRecommendedCoursesApi();
  return recommendedCoursesInfo?.data;
}

export async function getMyCourses(){
  const myCoursesInfo = await getMyCoursesApi();
  return myCoursesInfo?.data;
}

export async function getShortVideos(paramDetails:any) {
  const shortVideosInfo = await getShortVideosApi(paramDetails);
  return shortVideosInfo?.data;
}

export async function getFreeCourses(paramDetails:any) {
  const freeCoursesInfo = await getFreeCoursesApi(paramDetails);
  return freeCoursesInfo?.data;
}

export async function veryCoupon(paramDetails:any) {
  const couponVerifyInfo = await verifyCouponApi(paramDetails);
  return couponVerifyInfo?.data;
}

export async function initiateCoursePayment(paramDetails:any) {
  const paymentInitiateInfo = await initiateCoursePaymentApi(paramDetails);
  return paymentInitiateInfo?.data;
}

export async function getMyProfile(){
  const myProfileInfo = await getMyProfileApi();
  return myProfileInfo?.data;
}

export async function getLectureById(paramDetails:any) {
  const lectureInfo = await getLectureByIdApi(paramDetails);
  return lectureInfo?.data;
}

export async function getTodayClasses(){
  const todayClassesInfo = await getTodayClassesApi();
  return todayClassesInfo?.data;
}

export async function getMyCoursesByBatch(paramDetails:any) {
  const myCoursesInfo = await getMyCoursesByBatchApi(paramDetails);
  return myCoursesInfo?.data;
}

export async function getSubjectOfBatch(paramDetails:any){
  const subjectByBatchInfo = await getSubjectOfBatchApi(paramDetails);
  return subjectByBatchInfo?.data;
}

export async function getBatchDoubt(paramDetails:any) {
  const batchDoubtInfo = await getBatchDoubtsApi(paramDetails);
  return batchDoubtInfo?.data;
}

export async function getQuizzDetailsByBatchId(paramDetails:any){
  const quizzInfo = await getQuizzDetailsByBatchIdApi(paramDetails);
  return quizzInfo;
}

// export async function getQuizById