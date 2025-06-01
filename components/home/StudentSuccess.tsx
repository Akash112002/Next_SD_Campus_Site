import React from "react";
import SucessStoryImg from "@/assets/images/home/success-story.png";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { BsBlockquoteLeft, BsHeartFill } from "react-icons/bs";
import ReviewImg from "@/assets/images/home/review.gif";
import ReviewAvatar from "@/assets/images/home/review-avatar.png";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

export default function StudentSuccess() {
  return (
    <section className="bg-[#FDFBF6] py-10 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex flex-col py-4">
          <Image src={SucessStoryImg} alt="success story" />
          <h1 className="text-2xl py-2 -ml-2 font-semibold flex flex-row items-center gap-2">
            Student Success
            <span className="text-primary flex flex-row items-center gap-2">
              {" "}
              <BsHeartFill size={20} className="mt-2" /> Stories
            </span>
          </h1>
        </div>

        <Card className="bg-white p-4 shadow-md rounded-xl mb-6">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/3 w-full flex justify-center mb-4 md:mb-0">
              <Image
                src={ReviewImg}
                alt="Student"
                width={180}
                height={180}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="md:w-2/3 text-center flex flex-col items-center">
              <FaQuoteLeft className="text-primary w-6 h-6 mb-2 text-center" />
              <p className="text-gray-700 mb-4 justify-center">
                SD Campus Transformed My Approach To The BPSC Exam. The
                Faculty’s Guidance, Comprehensive Study Material, And Regular
                Mock Tests Were Pivotal In My Success. The Personalized Study
                Plan Kept Me Motivated And Focused Throughout My Preparation. I
                Couldn’t Have Asked For A Better Learning Experience!
              </p>
              <div className="flex items-center gap-2">
                <Image
                  src={ReviewAvatar}
                  alt="Avatar"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div className="text-left">
                  <p className="font-semibold text-xl">Ravi Sharma</p>
                  <p className="text-xs text-gray-500">
                    Rank -1 | Sainik Entrance Exam
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Carousel className="rounded-lg shadow-lg">
          <CarouselContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="bg-white shadow-sm relative p-4">
                  <div className="relative">
                    <Image
                      src={ReviewImg}
                      alt="Student"
                      //   width={350}
                      //   height={100}
                      className="rounded-md object-cover"
                    />
                    <Button className="absolute bottom-2 right-2 bg-white rounded-full p-1 shadow">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        className="w-4 h-4 text-green-600"
                      >
                        <path d="M10.804 8 5.396 4.535v6.93z" />
                        <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H2z" />
                      </svg>
                    </Button>
                  </div>
                  <CardContent className="mt-3 p-0">
                    <p className="text-sm text-gray-600 mb-2 line-clamp-4">
                      SD Campus Transformed My Approach To The BPSC Exam. The
                      Faculty’s Guidance, Comprehensive Study Material, And
                      Regular Mock Tests Were Pivotal In My Success.
                    </p>
                    <div className="flex items-center gap-2">
                      <Image
                        src={ReviewAvatar}
                        alt="Avatar"
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                      <div className="text-left">
                        <p className="text-lg font-medium">Ravi Sharma</p>
                        <p className="text-xs text-gray-400">
                          Rank -1 | Sainik Entrance Exam
                        </p>
                      </div>
                    </div>
                  </CardContent>

                  <FaQuoteRight className="absolute bottom-2 right-2 text-primary -mb-3 w-5 h-6" />
                </Card>
              ))}
            </div>
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>

        {/* <div className="flex gap-4 justify-center items-center">
          <Button variant="ghost" size="icon">
            <ChevronLeft className="w-5 h-5" />
          </Button>

          {[1, 2, 3].map((i) => (
            <Card key={i} className="w-[250px] bg-white p-4 shadow-sm relative">
              <div className="relative">
                <Image
                  src={ReviewImg}
                  alt="Student"
                  width={250}
                  height={100}
                  className="rounded-md object-cover"
                />
                <Button className="absolute bottom-2 right-2 bg-white rounded-full p-1 shadow">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    className="w-4 h-4 text-green-600"
                  >
                    <path d="M10.804 8 5.396 4.535v6.93z" />
                    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H2z" />
                  </svg>
                </Button>
              </div>
              <CardContent className="mt-3 p-0">
                <p className="text-sm text-gray-600 mb-2 line-clamp-4">
                  SD Campus Transformed My Approach To The BPSC Exam. The
                  Faculty’s Guidance, Comprehensive Study Material, And Regular
                  Mock Tests Were Pivotal In My Success.
                </p>
                <div className="flex items-center gap-2">
                  <Image
                    src={ReviewAvatar}
                    alt="Avatar"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <div className="text-left">
                    <p className="text-lg font-medium">Ravi Sharma</p>
                    <p className="text-xs text-gray-400">
                      Rank -1 | Sainik Entrance Exam
                    </p>
                  </div>
                  
                </div>
              </CardContent>
            
               <FaQuoteRight className="absolute bottom-2 right-2 text-primary -mb-5 w-5 h-6" />
            </Card>
          ))}

          <Button variant="ghost" size="icon">
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div> */}
      </div>
    </section>
  );
}
