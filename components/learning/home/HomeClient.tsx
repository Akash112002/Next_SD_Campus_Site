"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import Banner from "@/components/home/Banner";
import YouTubeSection from "@/components/home/YouTubeSection";
import Image from 'next/image';
import Questions from "@/assets/images/my-courses/questions.png";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";


import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTelegramPlane, FaTwitter, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

type BannerItem = { url: string };
type Props = { bannerData: BannerItem[] };

const HomeClient = ({ bannerData }: Props) => (
  <div className="flex flex-col flex-1 px-10">

    
    <Banner bannerData={bannerData} />

  
    <section className="flex flex-col gap-4 py-6 md:gap-6 md:py-8">
      <h1 className="text-2xl font-bold">Offering Courses</h1>
      <hr />
      <Card className="w-80">
        <CardHeader>
          <CardTitle className="text-xl">Booster Webinar</CardTitle>
          <hr />
        </CardHeader>
        <div className="relative h-48 w-full">
          {/* <Image src="https://via.placeholder.com/300x200" alt="Course Thumbnail" fill className="object-cover rounded" /> */}
        </div>
        <CardFooter className="flex justify-between mt-5 space-x-4">
          <Button className="bg-white border border-orange-600 text-orange-600 w-1/2 py-2 px-4 text-lg">Explore</Button>
          <Button className="bg-orange-500 w-1/2 py-2 px-4 hover:shadow-xl shadow text-lg text-white">Buy Now</Button>
        </CardFooter>
      </Card>
    </section>

    {/* YouTube Section */}

    <div className="flex flex-col gap-4 py-6 md:gap-6 md:py-8">
      <h1 className="text-2xl font-bold">SD Campus YouTube Channels</h1>
      <hr />
      <YouTubeSection />
    </div>

    {/* New Help & Social Join Section */}
    <div className="flex flex-col md:flex-row gap-6 py-10">
      {/* Left Box: Help + Image */}
      <div className="flex-1 border rounded-lg p-6 shadow-md bg-white flex flex-col md:flex-row items-center">
        <div className="flex-1">
          <h4 className="text-xl font-semibold mb-4">Need Our Help?</h4>
          <button className="flex items-center gap-3 bg-white text-orange-600 border border-orange-500 px-4 py-2 rounded-lg w-1/3 mb-3 cursor-pointer transition">
            <FaPhoneAlt className="text-xl" />
            +91 7428394524
          </button>
          <button className="flex items-center gap-3 bg-orange-500 text-white px-4 py-2 rounded-lg w-1/3 cursor-pointer">
            <FaWhatsapp className="text-xl" />
            Chat on WhatsApp
          </button>
        </div>
        <div className="w-32 h-32 md:ml-6 mt-6 md:mt-0">
          <Image
            src={Questions} 
            alt="Support"
            width={128}
            height={128}
            className="rounded-full object-cover"
          />
        </div>
      </div>

      
      <div className="flex-1 border rounded-lg p-6 shadow-md bg-white">
        <h1 className="text-xl font-semibold mb-2">Join us on</h1>
        <hr className="mb-4" />
        <div className="flex gap-4 text-2xl">
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF className="text-blue-600" /></a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram className="hover:text-pink-500" /></a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn className="hover:text-blue-700" /></a>
          <a href="https://t.me/" target="_blank" rel="noopener noreferrer"><FaTelegramPlane className="hover:text-blue-400" /></a>
          <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter className="hover:text-sky-500" /></a>
        </div>
      </div>
    </div>
  </div>
);

export default HomeClient;
