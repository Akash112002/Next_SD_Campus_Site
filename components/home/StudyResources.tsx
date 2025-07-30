"use client";

import * as React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";


import BookImg2 from "@/assets/images/home/books/SD0302.png";
import BookImg3 from "@/assets/images/home/books/SD0303.png";
import BookImg4 from "@/assets/images/home/books/SD0439.png";


import Cbs9thClass from "@/assets/images/books/cbs_9th.jpg";
import Cbs9thClassFront from "@/assets/images/books/cbs_9th_front.jpg";
import Sainik9th from "@/assets/images/books/sainik_9th.jpg"; 
import Front9th from "@/assets/images/books/front_9th.jpg";
import StudyGuide from "@/assets/images/books/study_guide_9th.jpg";
import SainikHindi from "@/assets/images/books/sainik_hindi_9th.jpg";
import SGuide from "@/assets/images/books/s_guide_9th.jpg";
import Class6thSainik from "@/assets/images/books/class_6th_sainik.jpg";

function StudyResources() {
  // Book data with titles (add more info as needed)
  const books = [
    { img:Cbs9thClass, imgFront:Cbs9thClassFront, title: "Book Title 1" },
    { img: Sainik9th, imgFront:Front9th, title: "Book Title 2" },
    { img: StudyGuide, imgFront:SGuide, title: "Book Title 3" },
    { img: SainikHindi, imgFront:Class6thSainik, title: "Book Title 4" },

  ];

  return (
    <section className="px-2 sm:px-8 py-12 md:px-10 w-full">
      <div className="mb-6 text-left font-semibold break-words text-lg sm:text-xl md:text-2xl flex flex-col md:flex-row md:items-center md:gap-2">
        <span className="block md:inline">Study Resources for</span>
        <span className="text-primary font-semibold block md:inline">School Entrance Exam Preparation</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-4 gap-4 sm:gap-2 justify-center">
        {books.map((book, idx) => (
          <BookCard key={idx} image={book.img} backImg={book.imgFront} title={book.title} />
        ))}
      </div>
    </section>
  );
}

export default StudyResources;

// BookCard component styled like arihantbooks.com
function BookCard({ image, backImg, title }: { image: any; backImg:any, title: string }) {
  const [isFlipped, setIsFlipped] = React.useState(false);
  // Handle touch for mobile/tablet
  const handleTouchStart = () => setIsFlipped(true);
  const handleTouchEnd = () => setIsFlipped(false);
  return (
    <Link
      href="https://sdpublication.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
      target="_blank"
      className="block"
    >
      <div className="relative bg-white rounded-lg border-0 border-gray-100 flex flex-col items-center p-2 sm:p-4 h-full">
        <div
          className="w-full aspect-[3/4] flex items-center justify-center mb-2 sm:mb-3 relative overflow-hidden rounded-md group"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => setIsFlipped(true)}
          onMouseLeave={() => setIsFlipped(false)}
        >
          {/* Back Image (default) */}
          <Image
            src={image}
            alt={title}
            className={`object-contain w-full h-full transition-opacity duration-300 absolute inset-0 ${isFlipped ? 'opacity-0' : 'opacity-100'}`}
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Front Image (on hover/touch) */}
          <Image
            src={backImg}
            alt={title}
            className={`object-contain w-full h-full transition-opacity duration-300 absolute inset-0 ${isFlipped ? 'opacity-100' : 'opacity-0'}`}
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
        <Button className="w-full rounded bg-primary text-white py-2 text-xs sm:text-sm md:text-base font-semibold hover:brightness-110 hover:shadow-xl cursor-pointer">
          Buy Now
        </Button>
      </div>
    </Link>
  );
}
