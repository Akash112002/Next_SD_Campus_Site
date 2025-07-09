"use client";

import React from 'react';

import { useEffect,useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import Banner from "@/components/home/Banner";
import YouTubeSection from "@/components/home/YouTubeSection";
import { Card, CardFooter, CardContent, CardTitle } from "@/components/ui/card";
import Questions from "@/assets/images/my-courses/questions.png";
import useFetch from "@/hooks/use-fetch";
import { getTodayClasses } from "@/actions/home";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTelegramPlane,
  FaPhoneAlt,
  FaWhatsapp
} from 'react-icons/fa';

import { FaXTwitter } from 'react-icons/fa6';

type BannerItem = { url: string };
type Props = { bannerData: BannerItem[] };

const HomeClient = ({ bannerData }: Props) => {
  const { loading: todayLoading, data: todayClasses, fn: fetchTodayClasses } = useFetch(getTodayClasses);

  // Fetch today's classes on mount
  useEffect(() => {
  const getTodayClasses = async () => {
    await fetchTodayClasses();
  };

  getTodayClasses();
}, []);
  return (
    <section className="space-y-8">
      <section className="">
        {/* Banner */}
        <Banner bannerData={bannerData} />
      </section>

      {/* Today Classes Section */}
      <section className="px-4 md:px-2">
        <div className="border rounded-xl shadow bg-white">
          <div className="border-b px-4 py-4">
            <h2 className="text-2xl font-bold text-black">Today’s Classes</h2>
          </div>

          {/* Content */}
          <div className="p-4">
            {todayLoading && <div>Loading...</div>}
            {!todayLoading && todayClasses && todayClasses.length > 0 ? (
              <ul className="space-y-3">
                {todayClasses.map((cls: any, idx: number) => (
                  <li key={idx} className="border rounded-lg p-3 flex flex-col md:flex-row md:items-center gap-2 bg-gray-50">
                    <span className="font-semibold text-lg text-orange-600">{cls.title}</span>
                    <span className="text-gray-700 text-sm">{cls.time}</span>
                    <span className="text-gray-500 text-xs">{cls.teacher}</span>
                  </li>
                ))}
              </ul>
            ) : !todayLoading && (
              <div className="text-gray-500">No classes scheduled for today.</div>
            )}
          </div>

        </div>
      </section>

      {/* Offering Courses */}

      <section className="px-4 md:px-2">
        <div className="border rounded-xl shadow bg-white">
          <div className="border-b px-4 py-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-black">
              Offering Courses for School Entrance Exams
            </h2>
            <Link href="/courses" className="text-orange-600 hover:underline text-sm md:text-base">
              View all
            </Link>
          </div>
          <Card className="w-[300px] rounded-2xl shadow-md">
            <CardContent className="h-[300px] bg-gray-100 rounded-t-2xl">
              {/* Placeholder for image or content */}
            </CardContent>
            <CardFooter className="flex justify-between gap-2 p-4">
              <Button variant="outline" className="w-1/2 border-orange-600 text-orange-600 cursor-pointer">
                Explore
              </Button>
              <Button className="w-1/2 bg-orange-500 hover:bg-orange-600 cursor-pointer">
                Buy Now
              </Button>
            </CardFooter>
          </Card>

          {/* Content */}
          <div className="p-4">
            {/* Add your course cards here */}
          </div>
        </div>
      </section>


      {/* YouTube Section */}
      <section className="px-4 md:px-2">
        <div className="border rounded-xl shadow bg-white">
          {/* Styled Heading */}
          <div className="border-b px-4 py-4">
            <h2 className="text-2xl font-bold text-black">SD Campus YouTube Channels</h2>
          </div>

          {/* Content */}
          <div className="p-4">
            <YouTubeSection />
            {/* Optional bottom color strip */}
            {/* <div className="h-1 mt-4 bg-[#a855f7] rounded" /> */}
          </div>
        </div>
      </section>

      {/* Help & Social */}
      <section className="px-4 md:px-2 flex flex-col md:flex-row gap-4 py-2">
        {/* Help Box */}
        <div className="flex-1 rounded-xl p-2 bg-white border shadow-md flex flex-col md:flex-row items-center justify-between px-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">Need Our Help?</h3>

            <a
              href="tel:+917428394524"
              className="flex items-center justify-center gap-3 text-orange-600 border border-orange-500 px-5 py-3 rounded-lg w-60 mb-3 font-medium text-base hover:shadow transition"
            >
              <FaPhoneAlt className="text-xl" />
              Call +917428394524
            </a>

            <a
              href="https://wa.me/917428394524"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 from bg-orange-600 text-white px-4 py-3 rounded-lg w-60 font-medium text-base hover:shadow transition"
            >
              <FaWhatsapp className="text-xl" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="w-32 h-32 mt-6 md:mt-0">
            <Image
              src={Questions}
              alt="Support"
              width={128}
              height={128}
              className="object-conver"
            />
          </div>
        </div>


        {/* Social Box */}
        <div className="flex-1 min-h-[140px] p-4 border rounded-xl shadow bg-white flex flex-col justify-center">
          <h3 className="text-2xl font-semibold border-b border-gray-300 pb-2 mb-8">
            Join Us On
          </h3>
          <div className="flex gap-4">
            {[
              { icon: FaFacebookF, color: "text-blue-600", link: "https://facebook.com " },
              { icon: FaInstagram, color: "text-pink-500", link: "https://instagram.com" },
              { icon: FaLinkedinIn, color: "text-blue-700", link: "https://linkedin.com" },
              { icon: FaTelegramPlane, color: "text-sky-400", link: "https://t.me" },
              { icon: FaXTwitter, color: "text-black", link: "https://twitter.com" },
            ].map(({ icon: Icon, color, link }, i) => (
              <a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-white shadow-md border-[#eee] rounded-full flex items-center justify-center hover:scale-105 transition"
              >
                <Icon className={`text-4xl ${color}`} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default HomeClient;
