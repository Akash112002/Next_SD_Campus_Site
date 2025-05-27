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
import exploreNow from "@/assets/images/home/explore-now.png";
import headingUnderline from "@/assets/images/home/heading-underline.png";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import QueryForm from "@/assets/images/home/query--form.png";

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

      <div className="flex flex-row py-4">
        {" "}
        <span>
          <Image src={exploreNow} alt="" />
        </span>
        <span>
          <h1 className="text-2xl py-2 -ml-2">
            Explore <span className="text-primary">courses</span>
          </h1>
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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

      <div className="flex flex-row gap-2 text-2xl py-5">
        Course
        <span className="flex flex-col">
          <span>Features</span>
          <span>
            <Image
              src={headingUnderline}
              width={100}
              height={100}
              alt="Course"
            />
          </span>
        </span>
      </div>

      <div className="flex flex-col lg:flex-row w-full gap-6">
        <div className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Array(6)
              .fill(0)
              .map((_, index) => (
                <Card
                  key={index}
                  className="hover:shadow-xl transition-shadow h-full"
                >
                  <CardContent className="p-4 flex flex-col items-center text-center h-full">
                    <div className="mb-4">
                      <Image
                        src={card1}
                        width={200}
                        height={130}
                        alt="Feature"
                        className="w-full max-w-[253px] h-auto"
                      />
                    </div>
                    <p className="text-lg font-bold">Mock Tests & Quizzes</p>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
        <div className="w-full lg:w-1/2 flex justify-center items-start">
          <div className="relative w-full max-w-[400px] lg:max-w-[500px] aspect-[9/16]">
            <Image
              src={MobileWithMsg}
              alt="Mobile Features"
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-center bg-(--footer-bg-color)">
        <div className="w-full p-10">
          <div className={`flex flex-col gap-6`}>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Login</CardTitle>
                <CardDescription>
                  Enter your email below to login to your account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form>
                  <div className="flex flex-col gap-6">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <div className="flex items-center">
                        <Label htmlFor="password">Password</Label>
                        <a
                          href="#"
                          className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                        >
                          Forgot your password?
                        </a>
                      </div>
                      <Input id="password" type="password" required />
                    </div>
                    <Button type="submit" className="w-full">
                      Login
                    </Button>
                    <Button variant="outline" className="w-full">
                      Login with Google
                    </Button>
                  </div>
                  <div className="mt-4 text-center text-sm">
                    Don&apos;t have an account?{" "}
                    <a href="#" className="underline underline-offset-4">
                      Sign up
                    </a>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative aspect-square w-full max-w-[450px]">
            <Image
              src={QueryForm}
              alt="Happy students learning"
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

      </div>
      <div className="flex flex-row py-4">
        <h1 className="text-2xl py-2 -ml-2">
          Study Resources for<span className="text-primary"> Exam Preparation</span>
        </h1>
      </div>

      {/* {Books Sections} */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card
          className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
        >

          <div className="mt-25">
            <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
              Buy Now
            </Button>
          </div>

        </Card>

        <Card
          className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
        >

          <div className="mt-25">
            <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
              Buy Now
            </Button>
          </div>

        </Card>

        <Card
          className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
        >

          <div className="mt-25">
            <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
              Buy Now
            </Button>
          </div>

        </Card>

        <Card
          className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
        >

          <div className="mt-25">
            <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
              Buy Now
            </Button>
          </div>

        </Card>

      </div>

      <div className="flex flex-raw py-4">
        <h1 className="text-2xl py-2 -ml-2">
          Inspired students. <span className="text-primary">Inspired results</span>
        </h1>
      </div>
      <div>
        <p>Giving wings to a millions dreams,
          a million more to go</p>
      </div>

      {/* Rest banner will put here */}

      {/* {Educator section} */}

      <div className="flex flex-col lg:flex-row gap-8 items-center bg-(--footer-bg-color)">
        <div className="w-full p-10">
          <div className="flex flex-row gap-2 text-2xl py-5">
            India's top
            <span className="flex flex-col">
              <span className="text-primary font-bold">Educators</span>
              <span>
                <Image
                  src={headingUnderline}
                  width={100}
                  height={100}
                  alt="Course"
                />
              </span>
              <span>
                <Image
                  src={headingUnderline}
                  width={100}
                  height={100}
                  alt="Course"
                />
              </span>
            </span>
            To learn from
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <Card
              className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
            >
              <CardContent>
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
            </Card>
            <Card
              className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
            >
            </Card>
            <Card
              className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
            >
            </Card>
            <Card
              className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
            >
            </Card>

          </div>

        </div>
      </div>
    </div>














  );
}
