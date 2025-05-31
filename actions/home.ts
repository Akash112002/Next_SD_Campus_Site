import { getBannerApi } from "@/api/Home";

export async function getBanner() {
  const bannerInfo = await getBannerApi();
  console.log(bannerInfo);
  return bannerInfo?.data;
}
