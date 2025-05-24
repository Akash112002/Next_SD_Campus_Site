"use client";
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import Image from "next/image";
import SainikImg from "@/assets/images/home/sainik.png";
import JNV from "@/assets/images/home/JNV.png";
import Tuition from "@/assets/images/home/Tuition.png";
import card1 from "@/assets/images/course-card/card1.png";
import MobileWithMsg from "@/assets/images/course-card/Course-Features.png";

export default function Banner() {
  const sliderImages = [
    "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
    "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
    "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
    "https://static.sdcampus.com/Banner/SD_Publication/TEACHING_EXAMS_1745495327.jpg",
    "https://static.sdcampus.com/Banner/tuition_dvcsx/web_1745926401.jpg",
  ];

  return (
    <div className="w-full max-w-7xl mx-auto">
      <Carousel className="rounded-lg shadow-lg">
        <CarouselContent>
          {sliderImages.map((img, index) => (
            <CarouselItem key={index}>
              <div className="relative h-64 w-full">
                {" "}
                {/* Container must have position:relative */}
                <Image
                  src={img}
                  alt="Banner"
                  fill
                  className="object-cover" // or object-contain
                  sizes="100vw"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2" />
        <CarouselNext className="right-2" />
      </Carousel>

      <h2 className="text-2xl py-2">Card Design</h2>
      <div className="grid grid-cols-4 gap-4 h-100">
        <Card
          className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
        >
          <CardHeader>
            <CardTitle className="text-xl">
              Sainik Schools Entrance Exams(AISSEE)
            </CardTitle>
            <CardDescription>Class 6th & 9th</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col w-1/2 gap-2">
              <Button>Class 6th </Button>
              <Button className="" variant="secondary">
                Class 9th{" "}
              </Button>
            </div>

            <div className="mt-25">
              <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
                Explore Courses
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card
          className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
        >
          <CardHeader>
            <CardTitle className="text-xl">
              Jawahar Navodaya Vidyalaya Exams
            </CardTitle>
            <CardDescription>Class 6th & 9th</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col w-1/2 gap-2">
              <Button>Class 6th </Button>
              <Button className="" variant="secondary">
                Class 9th{" "}
              </Button>
            </div>

            <div className="mt-25">
              <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
                Explore Courses
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card
          className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
        >
          <CardHeader>
            <CardTitle className="text-xl">tuition Classes</CardTitle>
            <CardDescription>Class 4th to 10th</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col w-1/2 gap-2">
              <Button>CBSE Board</Button>
              <Button className="" variant="secondary">
                State Board{" "}
              </Button>
            </div>

            <div className="mt-25">
              <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
                Explore Courses
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card
          className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
        >
          <CardHeader>
            <CardTitle className="text-xl">
              Combo (Sainik, JNV, Tuition)Exams
            </CardTitle>
            <CardDescription>All Exams Courses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col w-1/2 gap-2">
              <Button>SAINIK</Button>
              <Button className="" variant="secondary">
                JNV{" "}
              </Button>
              <Button className="" variant="secondary">
                TUITIONS{" "}
              </Button>
            </div>

            <div className="mt-25">
              <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
                Explore Courses
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-2xl py-2">Course Features</h2>
      <div className="flex flex-row">
        <div className="w-1/2">
          <div className="grid grid-cols-2 gap-4 h-1/2">
            <Card className={`hover:shadow-xl`}>
              <CardContent>
                <div className="flex flex-col text-center items-center align-middle">
                  <Image src={card1} width={253} height={160} alt="Course" />
                  <p className="text-xl font-bold">Mock Tests & Quizzes</p>
                </div>
              </CardContent>
            </Card>

            <Card className={`hover:shadow-xl`}>
              <CardContent>
                <div className="flex flex-col text-center items-center align-middle">
                  <Image src={card1} width={253} height={160} alt="Course" />
                  <p className="text-xl font-bold">Mock Tests & Quizzes</p>
                </div>
              </CardContent>
            </Card>

            <Card className={`hover:shadow-xl`}>
              <CardContent>
                <div className="flex flex-col text-center items-center align-middle">
                  <Image src={card1} width={253} height={160} alt="Course" />
                  <p className="text-xl font-bold">Mock Tests & Quizzes</p>
                </div>
              </CardContent>
            </Card>

            <Card className={`hover:shadow-xl`}>
              <CardContent>
                <div className="flex flex-col text-center items-center align-middle">
                  <Image src={card1} width={253} height={160} alt="Course" />
                  <p className="text-xl font-bold">Mock Tests & Quizzes</p>
                </div>
              </CardContent>
            </Card>

            <Card className={`hover:shadow-xl`}>
              <CardContent>
                <div className="flex flex-col text-center items-center align-middle">
                  <Image src={card1} width={253} height={160} alt="Course" />
                  <p className="text-xl font-bold">Mock Tests & Quizzes</p>
                </div>
              </CardContent>
            </Card>

            <Card className={`hover:shadow-xl`}>
              <CardContent>
                <div className="flex flex-col text-center items-center align-middle">
                  <Image src={card1} width={253} height={160} alt="Course" />
                  <p className="text-xl font-bold">Mock Tests & Quizzes</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="w-1/2">
          <Image src={MobileWithMsg} className="" alt="" />
        </div>
      </div>

      <div className="py-3 flex gap-2"></div>
    </div>
  );
}
