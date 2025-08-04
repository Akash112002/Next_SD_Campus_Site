"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

// Your image imports
import Cbs9thClass from "@/assets/images/books/cbs_9th.jpg";
import Cbs9thClassFront from "@/assets/images/books/cbs_9th_front.jpg";
import Sainik9th from "@/assets/images/books/sainik_9th.jpg";
import Front9th from "@/assets/images/books/front_9th.jpg";
import StudyGuide from "@/assets/images/books/study_guide_9th.jpg";
import SainikHindi from "@/assets/images/books/sainik_hindi_9th.jpg";
import SGuide from "@/assets/images/books/s_guide_9th.jpg";
import Class6thSainik from "@/assets/images/books/class_6th_sainik.jpg";
import JnvCombo from "@/assets/images/books/jnvcombo.jpg";
import JnvFront from "@/assets/images/books/jnvfront.jpg";
import S6thEng from "@/assets/images/books/s_6th_eng.jpg";
import S6thEback from "@/assets/images/books/s_6th_eback.jpg";
import SEngSP from "@/assets/images/books/s_eng_sp.jpg";
import SEngSPBack from "@/assets/images/books/s_eng_spback.jpg";

function StudyResources() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Manual Scroll only, no auto-slide
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.offsetWidth * 0.6;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const books = [
    {
      img: Cbs9thClass,
      imgFront: Cbs9thClassFront,
      title: "5 Book Combo for Class 9",
      description: "Includes Science, Social Science, Intelligence & Math for Sainik, JNV, RMS.",
      link: "https://sdpublication.com/product/5-book-combo-for-aissee-sainik-school-2025-comprehensive-study-guides-with-5000-practice-questions-for-class-9-includes-general-science-social-science-intelligence-and-mathematics-ideal-for-jnv-rms-chs-rimc-exams",
      discount: "20% OFF",
    },
    {
      img: SainikHindi,
      imgFront: Class6thSainik,
      title: "Hindi Medium Combo Class 6",
      description: "Combo for AISSEE 2025 with solved papers in Hindi medium.",
      link: "https://sdpublication.com/product/aissee-all-india-sainik-school-entrance-exam-2025-class-6-2-book-combo-comprehensive-study-guides-with-solved-papers-and-practice-sets-hindi-sd-publications",
      discount: "10% OFF",
    },
    {
      img: Sainik9th,
      imgFront: Front9th,
      title: "Complete Study Guide Class 9",
      description: "Practice sets with solved papers for AISSEE 2025 Class 9.",
      link: "https://sdpublication.com/product/comprehensive-study-guide-for-aissee-sainik-school-2026-social-science-english-class-9",
      discount: "20% OFF",
    },
    {
      img: StudyGuide,
      imgFront: SGuide,
      title: "Subject-wise Prep Guide",
      description: "Focused prep material with 5000+ questions for core subjects.",
      link: "https://sdpublication.com/product/sainik-school-2026-complete-chapter-wise-study-guide-intelligence-class-9-1100-practice-questions-with-explanations-language-english-publisher-sd-publication-paperback-sd-publication",
      discount: "15% OFF",
    },
    {
      img: SEngSP,
      imgFront: S6thEng,
      title: "English Medium Combo Class 6",
      description: "2-book combo for AISSEE 2025 Class 6 with solved papers & practice sets.",
      link: "https://sdpublication.com/product/aissee-all-india-sainik-school-entrance-exam-2025-class-6-2-book-combo-comprehensive-study-guide-with-solved-papers-and-practice-sets-english-sd-publications",
      discount: "10% OFF",
    },
    {
      img: JnvCombo,
      imgFront: JnvFront,
      title: "JNV Entrance Exam Combo",
      description: "JNV entrance pack with mock tests and practice questions.",
      link: "https://sdpublication.com/book5",
      discount: "5% OFF",
    },
    {
      img: S6thEng,
      imgFront: S6thEback,
      title: "Sainik School Guide Class 6",
      description: "English medium guide with solved papers and practice sets.",
      link: "https://sdpublication.com/product/sainik-school-class-6-guide-solved-paper-practice-sets-english-medium",
      discount: "10% OFF",
    },
    {
      img: SEngSP,
      imgFront: SEngSPBack,
      title: "Class 6 Solved Papers - English",
      description: "Sainik School Class 6 solved papers & practice sets in English.",
      link: "https://sdpublication.com/product/sainik-class-6-solved-paper-practice-sets-english-medium",
      discount: "10% OFF",
    },
  ];

  return (
    <section className="px-2 sm:px-8 py-12 md:px-10 w-full">
      <div className="mb-6 text-left font-semibold break-words text-lg sm:text-xl md:text-2xl flex flex-col md:flex-row md:items-center md:gap-2">
        <span className="block md:inline">Study Resources for</span>
        <span className="text-primary font-semibold block md:inline">
          School Entrance Exam Preparation
        </span>
      </div>

      <div className="relative">
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 z-10 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 bg-transparent text-black hover:bg-transparent focus:bg-transparent rounded-full"
          aria-label="Previous"
          style={{ border: 'none', boxShadow: 'none' }}
        >
          <span className="flex items-center justify-center w-full h-full text-2xl">&#8592;</span>
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 z-10 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 bg-transparent text-black hover:bg-transparent focus:bg-transparent rounded-full"
          aria-label="Next"
          style={{ border: 'none', boxShadow: 'none' }}
        >
          <span className="flex items-center justify-center w-full h-full text-2xl">&#8594;</span>
        </button>

        {/* Book Slider */}
        <div
          ref={scrollRef}
          className="flex flex-row gap-4 sm:gap-6 overflow-x-auto scrollbar-hide py-2 px-2"
          style={{
            scrollSnapType: "x mandatory",
            maxWidth: "100%",
            width: "100%",
          }}
        >
          {books.map((book, idx) => (
            <div
              key={idx}
              style={{
                minWidth: "23.5%",
                maxWidth: "23.5%",
                flex: "0 0 23.5%",
                scrollSnapAlign: "start",
                position: "relative",
              }}
            >
              <BookCard
                image={book.img}
                backImg={book.imgFront}
                title={book.title}
                description={book.description}
                link={book.link}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}

export default StudyResources;

function BookCard({
  image,
  backImg,
  title,
  description,
  link,
  discount,
}: {
  image: any;
  backImg: any;
  title: string;
  description: string;
  link: string;
  discount?: string;
}) {
  const [isFlipped, setIsFlipped] = React.useState(false);

  return (
    <Link href={link} target="_blank" className="block relative">
      <div className="relative flex flex-col items-center p-2 sm:p-4 h-full">
        <div
          className="w-full aspect-[3/4] flex items-center justify-center mb-2 sm:mb-3 relative overflow-hidden rounded-md group"
          onTouchStart={() => setIsFlipped(true)}
          onTouchEnd={() => setIsFlipped(false)}
          onMouseEnter={() => setIsFlipped(true)}
          onMouseLeave={() => setIsFlipped(false)}
        >
          <Image
            src={image}
            alt={title}
            className={`object-contain w-full h-full transition-opacity duration-300 absolute inset-0 ${
              isFlipped ? "opacity-0" : "opacity-100"
            }`}
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <Image
            src={backImg}
            alt={title}
            className={`object-contain w-full h-full transition-opacity duration-300 absolute inset-0 ${
              isFlipped ? "opacity-100" : "opacity-0"
            }`}
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>

        <Button className="w-full rounded bg-primary text-white py-2 text-xs sm:text-sm md:text-base font-semibold hover:brightness-110 hover:shadow-xl cursor-pointer">
          Buy Now
        </Button>

        <p className="text-xs sm:text-sm text-center text-gray-700 mt-2">
          {description}
        </p>
      </div>
    </Link>
  );
}
