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
    <section className="px-2 sm:px-6 py-12 md:px-10 overflow-hidden w-full">
      <div className="mb-6 text-left text-xl sm:text-2xl md:text-3xl font-semibold" style={{fontFamily: 'inherit', fontWeight: 600}}>
        Study Resources for <span className="text-primary font-semibold">School Entrance Exam Preparation</span>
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
  return (
    <Link
      href="https://sdpublication.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
      target="_blank"
      className="block"
    >
      <div className="relative bg-white rounded-lg border-0 border-gray-100 flex flex-col items-center p-2 sm:p-4 h-full">
        {/* <div className="absolute z-20 left-3 top-3">
          <span className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white text-[10px] sm:text-xs font-bold px-2 py-1 rounded shadow-md uppercase tracking-wide">
            Trending
          </span>
        </div> */}
        {/* Book Image Flip: show back by default, front on hover */}
        <div className="w-full aspect-[3/4] flex items-center justify-center mb-2 sm:mb-3 relative overflow-hidden rounded-md group">
          {/* Back Image (default) */}
          <Image
            src={image}
            alt={title}
            className="object-contain w-full h-full transition-opacity duration-300 absolute inset-0 group-hover:opacity-0"
            priority
          />
          {/* Front Image (on hover) */}
          <Image
            src={backImg}
            alt={title}
            className="object-contain w-full h-full transition-opacity duration-300 opacity-0 group-hover:opacity-100"
            priority
          />
        </div>
        {/* <div className="w-full text-center mt-1 mb-2 sm:mt-2 sm:mb-3">
          <span className="font-medium text-xs sm:text-sm md:text-base text-gray-800 line-clamp-2">
            {title}
          </span>
        </div> */}
        <Button className="w-full rounded bg-primary text-white py-2 text-xs sm:text-sm md:text-base font-semibold hover:brightness-110 hover:shadow-xl cursor-pointer">
          Buy Now
        </Button>
      </div>
    </Link>
  );
}
