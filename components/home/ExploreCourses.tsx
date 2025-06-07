"use client";
import * as React from "react";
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
import exploreNow from "@/assets/images/home/explore-now.png";
import Link from "next/link";

function ExploreCourses({ categoryData }: { categoryData: any }) {
  console.log(categoryData);
  return (
    <section className="px-10">
      <div className="flex flex-row py-4">
        <span>
          <Image src={exploreNow} alt="" />
        </span>
        <span>
          <h1 className="text-2xl py-2 -ml-2 font-semibold">
            Explore <span className="text-primary">courses</span>
          </h1>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Sainik */}
        <Card className="rounded-2xl h-[400px] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl bg-[url('@/assets/images/home/sainikimg.png')] bg-no-repeat bg-right bg-contain">
          <CardHeader>
            <CardTitle className="text-xl">
              Sainik Schools Entrance Exams(AISSEE)
            </CardTitle>
            <CardDescription>Class 6th & 9th</CardDescription>
          </CardHeader>
          <CardContent className="h-full">
            <div className="flex flex-col w-1/2 gap-2">
              <Link href="/all-courses-page">
                <Button className="cursor-pointer">Class 6th</Button>
              </Link>
              <Link href="/all-courses-page">
                <Button variant="secondary" className="cursor-pointer">
                  Class 9th
                </Button>
              </Link>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between mt-5">
            <Link href="/all-courses-page">
              <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg cursor-pointer">
                Explore Courses
              </Button>
            </Link>
          </CardFooter>
        </Card>

        {/* JNV */}
        <Card className="rounded-2xl h-[400px] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl bg-[url('@/assets/images/home/jnv-img.png')] bg-no-repeat bg-right bg-contain">
          <CardHeader>
            <CardTitle className="text-xl">
              Jawahar Navodaya Vidyalaya Exams
            </CardTitle>
            <CardDescription>Class 6th & 9th</CardDescription>
          </CardHeader>
          <CardContent className="h-full">
            <div className="flex flex-col w-1/2 gap-2">
              <Link href="/all-courses-page">
                <Button className="cursor-pointer">Class 6th</Button>
              </Link>
              <Link href="/all-courses-page">
                <Button variant="secondary" className="cursor-pointer">
                  Class 9th
                </Button>
              </Link>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between mt-5">
            <Link href="/all-courses-page">
              <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg cursor-pointer">
                Explore Courses
              </Button>
            </Link>
          </CardFooter>
        </Card>

        {/* Tuition */}
        <Card className="rounded-2xl h-[400px] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl bg-[url('@/assets/images/home/tuition-img.png')] bg-no-repeat bg-right bg-contain">
          <CardHeader>
            <CardTitle className="text-xl">Tuition Classes</CardTitle>
            <CardDescription>Class 4th to 10th</CardDescription>
          </CardHeader>
          <CardContent className="h-full">
            <div className="flex flex-col w-1/2 gap-2">
              <Link href="/all-courses-page">
                <Button className="cursor-pointer">CBSE Board</Button>
              </Link>
              <Link href="/all-courses-page">
                <Button variant="secondary" className="cursor-pointer">
                  State Board
                </Button>
              </Link>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between mt-5">
            <Link href="/all-courses-page">
              <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg cursor-pointer">
                Explore Courses
              </Button>
            </Link>
          </CardFooter>
        </Card>

        {/* Combo */}
        <Card className="rounded-2xl h-[400px] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl bg-[url('@/assets/images/home/combo.png')] bg-no-repeat bg-right bg-contain">
          <CardHeader>
            <CardTitle className="text-xl">
              Combo (Sainik, JNV, Tuition)Exams
            </CardTitle>
            <CardDescription>All Exams Courses</CardDescription>
          </CardHeader>
          <CardContent className="h-full">
            <div className="flex flex-col w-1/2 gap-2">
              <Link href="/all-courses-page">
                <Button className="cursor-pointer">SAINIK</Button>
              </Link>
              <Link href="/all-courses-page">
                <Button variant="secondary" className="cursor-pointer">
                  JNV
                </Button>
              </Link>
              <Link href="/all-courses-page">
                <Button variant="secondary" className="cursor-pointer">
                  TUITIONS
                </Button>
              </Link>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between mt-5">
            <Link href="/all-courses-page">
              <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg cursor-pointer">
                Explore Courses
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}

export default ExploreCourses;
