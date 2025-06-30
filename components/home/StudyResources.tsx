"use client";

import * as React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

import BookImg1 from "@/assets/images/home/books/SD0258.png";
import BookImg2 from "@/assets/images/home/books/SD0302.png";
import BookImg3 from "@/assets/images/home/books/SD0303.png";
import BookImg4 from "@/assets/images/home/books/SD0439.png";
import BookImg5 from "@/assets/images/home/books/SD0440.png";
import BookImg6 from "@/assets/images/home/books/SD0441.png";
import BookImg7 from "@/assets/images/home/books/SD0442.png";
import BookImg8 from "@/assets/images/home/books/SD0443.png";

const sliderImages = [
  BookImg1,
  BookImg2,
  BookImg3,
  BookImg4,
  BookImg5,
  BookImg6,
  BookImg7,
  BookImg8,
];

function StudyResources() {
  const [startIndex, setStartIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % sliderImages.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // To show 4 cards starting from startIndex in a circular way
  const getVisibleSlides = () => {
    let slides = [];
    for (let i = 0; i < 4; i++) {
      slides.push(sliderImages[(startIndex + i) % sliderImages.length]);
    }
    return slides;
  };

  const visibleSlides = getVisibleSlides();

  return (
    <section className="px-2 sm:px-6 py-8 md:px-10 overflow-hidden w-full">
      <div className="mb-6 text-center">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold">
          Study Resources for{" "}
          <span className="text-primary">Exam Preparation</span>
        </h1>
      </div>
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
        {visibleSlides.map((img, idx) => (
          <TiltCard key={idx} image={img} />
        ))}
      </div>
    </section>
  );
}

export default StudyResources;

// 🎯 TiltCard component
function TiltCard({ image }: { image: any }) {
  const [style, setStyle] = React.useState({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setStyle({
      transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`,
      transition: "transform 0.1s",
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: `rotateX(0deg) rotateY(0deg) scale(1)`,
      transition: "transform 0.5s ease",
    });
  };

  return (
    <Link
      href="https://sdpublication.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
      target="_blank"
      className="block"
    >
      <div
        className="w-[160px] h-[240px] xs:w-[200px] xs:h-[300px] sm:w-[220px] sm:h-[340px] md:w-[260px] md:h-[400px] perspective-[1000px] mx-auto"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
      >
        <Card
          className="relative w-full h-full rounded-xl shadow-xl bg-gradient-to-br from-white to-slate-100"
          style={{
            border: "1.5px solid #ff8c00",
            boxShadow: "0 0 6px 1.5px rgba(255, 140, 0, 0.4)",
          }}
        >
          <CardContent className="p-2 pt-4 sm:p-4 sm:pt-6 flex justify-center items-center h-[80%]">
            <Image
              src={image}
              alt="Book"
              className="rounded-lg object-contain w-full h-full shadow-md"
            />
          </CardContent>
          <CardFooter className="absolute bottom-0 left-0 w-full p-0">
            <Button className="w-full rounded-b-xl bg-primary text-white py-3 sm:py-4 text-sm sm:text-base font-semibold hover:brightness-110 hover:shadow-xl cursor-pointer">
              Buy Now
            </Button>
          </CardFooter>
        </Card>
      </div>
    </Link>
  );
}
