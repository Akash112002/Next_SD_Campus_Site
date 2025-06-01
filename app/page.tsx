"use server";
import React from "react";
import Home from "@/components/Home";
import { getBanner, getCat } from "@/actions/home";
import WebsiteLayout from "./(website)/layout";
const HomePage = async () => {
  const bannerDataRes = await getBanner();
  const categoryDataRes = await getCat();
  return (
    <WebsiteLayout>
      <Home bannerData={bannerDataRes} categoryData={categoryDataRes} />
    </WebsiteLayout>
  );
};
export default HomePage;
