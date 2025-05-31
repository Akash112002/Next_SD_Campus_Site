"use server"
import React from "react";
import Home from "@/components/Home";
import { getBanner } from "@/actions/home";
// import WebsiteLayout from "@/app/(website)/Layout";
const HomePage = async () => {
  const response = await getBanner();
  return (
   <Home bannerData={response} />
  );
};
export default HomePage;
