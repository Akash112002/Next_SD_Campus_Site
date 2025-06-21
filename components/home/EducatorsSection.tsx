"use client";
import "swiper/css";
import "swiper/css/navigation";
import React, { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import headingUnderline from "@/assets/images/home/heading-underline.png";

// Swiper Imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";


const DetailModal = ({ educator, onClose, onPlayDemo }: any) => {
  if (!educator) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md relative shadow-lg">
        <button
          className="absolute top-2 right-2 text-gray-700 hover:text-black text-xl font-bold"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>
        <div className="text-center">
          <Image
            src={educator.profilePhoto}
            width={120}
            height={110}
            alt={educator.FullName}
            className="rounded-full mx-auto"
          />
          <h1 className="text-2xl font-semibold mt-2">{educator.FullName}</h1>
          <h3 className="text-red-500 text-md mb-4">{educator.subject || "Subject"}</h3>
          <div className="flex justify-center">
            <Button
              onClick={() => onPlayDemo(educator.demoVideo)}
              className="rounded-full text-white bg-orange-600 hover:bg-orange-700 text-base"
            >
              <Play className="mr-2 h-4 w-4" /> Play Demo
            </Button>
          </div>
          <hr className="my-6" />
          <h2 className="text-lg font-semibold">Experience & Expertise</h2>
          <ul className="text-gray-600 mt-2 text-sm space-y-1 text-left">
            {educator.qualification
              ?.split(",")
              .map((item: string, index: number) => (
                <li key={index}>• {item}</li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const VideoModal = ({ videoUrl, onClose }: { videoUrl: string; onClose: () => void }) => {
  if (!videoUrl) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-60">
      <div className="relative w-full max-w-5xl aspect-video rounded-2xl shadow-lg">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 bg-white text-black rounded-full px-3 py-1 text-2xl font-bold hover:bg-gray-200 transition"
          aria-label="Close"
        >
          ✕
        </button>
        <video
          src={videoUrl}
          controls
          autoPlay
          className="w-full h-full rounded-2xl"
        />
      </div>
    </div>
  );
};

const EducatorsSection = ({ teachersData }: { teachersData: any }) => {
  const [selectedEducator, setSelectedEducator] = useState(null);
  const [videoUrl, setVideoUrl] = useState("");

  return (
    <section className="py-8 px-4 sm:px-10 bg-[#fffefb]">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">
        India's top{" "}
        <span className="text-primary relative inline-block">
          Educators
          <Image
            src={headingUnderline}
            width={100}
            height={100}
            alt="underline"
            className="absolute bottom-0 left-0 translate-y-full"
          />
        </span>{" "}
        To learn from
      </h2>

      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop={true}
        spaceBetween={24}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
        className="mt-6"
      >
        {teachersData.map((educator: any, index: number) => (
          <SwiperSlide key={index}>
            <Card className="rounded-2xl bg-[#F2F9FF] hover:shadow-xl transition-all duration-300">
              <CardContent
                className="p-6 flex flex-col items-center text-center h-[200px]"
                style={{
                  background:
                    "linear-gradient(180deg, #fef9e6 0%, #fef9e6 50%, white 50%, #F2F9FF 100%)",
                }}
              >
                <Image
                  src={educator.profilePhoto}
                  width={160}
                  height={160}
                  alt={educator.FullName}
                  className="rounded-full object-cover"
                />
              </CardContent>
              <CardFooter className="flex flex-col items-center justify-center p-4 space-y-2 bg-white rounded-b-2xl">
                <h3 className="text-lg font-semibold">{educator.FullName}</h3>
                <p className="text-sm text-red-500 font-medium">{educator.subject[0]}</p>
                <Button
                  onClick={() => setSelectedEducator(educator)}
                  variant="outline"
                  className="rounded-full border border-gray-400 hover:bg-gray-100 cursor-pointer"
                >
                  View Details
                </Button>
              </CardFooter>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Modals */}
      <DetailModal
        educator={selectedEducator}
        onClose={() => setSelectedEducator(null)}
        onPlayDemo={(url: string) => setVideoUrl(url)}
      />
      <VideoModal videoUrl={videoUrl} onClose={() => setVideoUrl("")} />
    </section>
  );
};

export default EducatorsSection;
