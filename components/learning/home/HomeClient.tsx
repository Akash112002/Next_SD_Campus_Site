"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Banner from "@/components/home/Banner";
import YouTubeSection from "@/components/home/YouTubeSection";
import { Card, CardFooter, CardContent, CardTitle } from "@/components/ui/card";
import Questions from "@/assets/images/my-courses/questions.png";
import useFetch from "@/hooks/use-fetch";
import { getBanner, getTodayClasses } from "@/actions/home";
import { useParams } from "next/navigation";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTelegramPlane,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { getAllBatchesDetailsApi } from "@/api/Home";

const HomeClient = () => {
  const params = useParams();
  const {
    loading: todayLoading,
    data: todayClasses = [],
    fn: fetchTodayClasses,
  } = useFetch(getTodayClasses);

  console.log("Today Classes:", todayClasses);

  const {
    loading: loadingBanner,
    data: bannerData,
    fn: fnGetBannerData,
  } = useFetch(getBanner);

  const {
    loading: loadingBatch,
    data: batchDetails,
    fn: fnGetAllBatchesDetailsApi,
  } = useFetch(getAllBatchesDetailsApi);
  // getAllBatchesDetailsApi
  // Fetch today's classes on mount
  useEffect(() => {
    getTodayClasses();
    getBannerData();
    getBatchClasses();
  }, []);

  async function getTodayClasses() {
    const res = await fetchTodayClasses({});
    console.log("Today Classes API response:", res);
  }

  async function getBatchClasses() {
    await fnGetAllBatchesDetailsApi({
      limit: 10,
    });
  }

  async function getBannerData() {
    await fnGetBannerData();
  }
  return (
    <section className="space-y-8">
      <section className="">
        {/* Banner */}
        {bannerData && <Banner bannerData={bannerData} />}
      </section>

      {/* Today Classes Section */}
      <section className="px-4 md:px-2">
        <div className="border rounded-xl shadow bg-white">
          <div className="border-b px-4 py-4">
            <h2 className="text-2xl font-bold text-black">Today’s Classes</h2>
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="p-4">
              {todayLoading ? (
                <div>Loading...</div>
              ) : todayClasses.length > 0 ? (
                <ul className="space-y-3">
                  {todayClasses.map((cls: any, idx: number) => (
                    <li
                      key={cls._id || idx}
                      className="border rounded-lg p-3 flex flex-col md:flex-row md:items-center justify-between gap-2 bg-gray-50"
                    >
                      <div>
                        <p className="font-semibold text-lg text-orange-600">
                          {cls?.msg ?? "No message"}
                        </p>
                        <p className="text-sm text-gray-600">
                          Status:{" "}
                          <span className={cls?.status ? "text-green-600" : "text-red-600"}>
                            {cls?.status ? "Active" : "Inactive"}
                          </span>
                        </p>
                      </div>
                    </li>

                  ))}
                </ul>
              ) : (
                <div className="text-gray-500">
                  No classes scheduled for today.
                </div>
              )}
            </div>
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
            {batchDetails && batchDetails.length > 10 && (
              <Link
                href="/courses"
                className="text-orange-600 hover:underline text-sm md:text-base"
              >
                View all
              </Link>
            )}
          </div>
          {batchDetails ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {batchDetails?.batches.map((batch: any, index: number) => {
                // Find the matched category for this batch if needed
                let matchedCategory = null;
                if (batchDetails?.categories && Array.isArray(batchDetails.categories)) {
                  matchedCategory = batchDetails.categories.find((cat: any) =>
                    cat?.slug && batch?.categorySlug && cat.slug === batch.categorySlug
                  );
                }
                // fallback: if not found, use first category or empty string
                if (!matchedCategory && batchDetails?.categories && batchDetails.categories.length > 0) {
                  matchedCategory = batchDetails.categories[0];
                }
                return (
                  <div
                    key={index}
                    className="w-full rounded-[12px] border border-gray-300 shadow-md p-2 "
                  >
                    {(batch?.language === "en" && (
                      <span className="bg-gradient-to-r from-red-600 to-red-200 text-[10px] sm:text-xs font-bold px-2 py-1 rounded shadow-md uppercase tracking-wide">
                        English
                      </span>
                    )) || (
                        <span className="bg-gradient-to-r from-green-600 to-green-200 text-[10px] sm:text-xs font-bold px-2 py-1 rounded shadow-md uppercase tracking-wide">
                          Hinglish
                        </span>
                      )}
                    <img
                      src={batch?.banner ?? ""}
                      alt="Batch"
                      className="w-full rounded-t-[12px]"
                    />
                    <hr className="mb-3" />
                    <h4 className="text-gray-500 flex justify-center font-bold ">
                      {batch?.batchName}-{batch?.batchId}
                    </h4>

                    <div className="flex justify-between gap-2">
                      <Link
                        className="w-full"
                        href={`/ (website )/${matchedCategory?.slug || ''}/${batch.batchSlug}`.replace(/\s+/g, '')}
                      >
                        <button className="w-full h-[46px] rounded-[6px] border border-[#FF3D00] bg-white text-[#FF3D00] font-medium cursor-pointer">
                          Explore
                        </button>
                      </Link>
                      <Link
                        className="w-full"
                        href={`/ (website )/${matchedCategory?.slug || ''}/${batch.batchSlug}`.replace(/\s+/g, '')}
                      >
                        <button className="w-full h-[46px] cursor-pointer rounded-[6px] border border-[#FF3D00] bg-[#FF3D00] text-white font-medium">
                          Buy Now
                        </button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-gray-500 p-5">
              No classes scheduled for today.
            </div>
          )}

          {/* Content */}
          <div className="p-4">{/* Add your course cards here */}</div>
        </div>
      </section>

      {/* YouTube Section */}
      <section className="px-4 md:px-2">
        <div className="border rounded-xl shadow bg-white">
          {/* Styled Heading */}
          <div className="border-b px-4 py-4">
            <h2 className="text-2xl font-bold text-black">
              SD Campus YouTube Channels
            </h2>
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
              {
                icon: FaFacebookF,
                color: "text-blue-600",
                link: "https://facebook.com ",
              },
              {
                icon: FaInstagram,
                color: "text-pink-500",
                link: "https://instagram.com",
              },
              {
                icon: FaLinkedinIn,
                color: "text-blue-700",
                link: "https://linkedin.com",
              },
              {
                icon: FaTelegramPlane,
                color: "text-sky-400",
                link: "https://t.me",
              },
              {
                icon: FaXTwitter,
                color: "text-black",
                link: "https://twitter.com",
              },
            ].map(({ icon: Icon, color, link }, i) => (
              <a
                title={link}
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
