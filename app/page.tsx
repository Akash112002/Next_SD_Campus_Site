"use server"
import React from "react";
import Home from "@/components/Home";
import { getBanner, getCat } from "@/actions/home";
// import WebsiteLayout from "@/app/(website)/Layout";
const HomePage = async () => {
  const bannerDataRes = await getBanner();
  const categoryDataRes = await getCat();
  return (
   <Home bannerData={bannerDataRes} categoryData={categoryDataRes} />
  );
};
export default HomePage;
