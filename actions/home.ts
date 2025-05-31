import { getBannerApi, getCatApi, getAllTeachersApi } from "@/api/Home";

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

export async function getAllTeachers() {
  const teachersInfo = await getAllTeachersApi();
  return teachersInfo?.data;
}
