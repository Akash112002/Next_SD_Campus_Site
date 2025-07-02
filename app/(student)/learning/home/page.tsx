"use server";
import React from "react";
import HomeClient from "@/components/learning/home/HomeClient"; // rename the client component
import { getBanner } from "@/actions/home";

const HomePage = async () => {
  // const bannerData = await getBanner(); // server function

  // return <HomeClient bannerData={bannerData} />;
};

export default HomePage;
