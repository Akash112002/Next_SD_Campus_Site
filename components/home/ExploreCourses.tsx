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
import Link from 'next/link';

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
<<<<<<< Updated upstream

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link href="/school-entrance-exams/sainik-school" passHref>
          <Card
            className="bg-[url('@/assets/images/home/sainikimg.png')] bg-no-repeat bg-right h-[414px] shadow-2xl transform -translate-y-2 transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] hover:-translate-y-3"
          >
            <CardHeader>
              <CardTitle className="text-xl">
                Sainik Schools Entrance Exams(AISSEE)
              </CardTitle>
              <CardDescription>Class 6th & 9th</CardDescription>
            </CardHeader>
            <CardContent className="h-full">
              <div className="flex flex-col w-1/2 gap-2">
                <Button>Class 6th </Button>
                <Button variant="secondary">Class 9th</Button>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between mt-5">
              <Button className="w-full bg-button py-5 shadow text-lg">
                Explore Courses
=======
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <Link href="/school-entrance-exams/sainik-school" passHref>
      
        <Card
          className={`hover:shadow-xl bg-[url('../assets/images/home/sainikimg.png')] bg-no-repeat bg-right h-[414px]`}
        >
          <CardHeader>
            <CardTitle className="text-xl">
              Sainik Schools Entrance Exams(AISSEE)
            </CardTitle>
            <CardDescription>Class 6th & 9th</CardDescription>
          </CardHeader>
          <CardContent className="h-full">
            <div className="flex flex-col w-1/2 gap-2">
              <Button>Class 6th </Button>
              <Button className="" variant="secondary">
                Class 9th{" "}
              </Button>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between mt-5">
            <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
              Explore Courses
            </Button>
          </CardFooter>
        </Card>
      </Link>
      <Link href="/school-entrance-exams/jnv-school" passHref>
        <Card
          className={`hover:shadow-xl bg-[url('../assets/images/home/jnv-img.png')] bg-no-repeat bg-right h-[414px]`}
        >
          <CardHeader>
            <CardTitle className="text-xl">
              Jawahar Navodaya Vidyalaya Exams
            </CardTitle>
            <CardDescription>Class 6th & 9th</CardDescription>
          </CardHeader>
          <CardContent className="h-full">
            <div className="flex flex-col w-1/2 gap-2">
              <Button>Class 6th </Button>
              <Button className="" variant="secondary">
                Class 9th{" "}
              </Button>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between mt-5">
            <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
              Explore Courses
            </Button>
          </CardFooter>
        </Card>
      </Link>
      <Link href="/school-entrance-exams/combo-batch-jnv-sainik" passHref>
        <Card
          className={`hover:shadow-xl bg-[url('../assets/images/home/combo.png')] bg-no-repeat bg-right h-[414px]`}
        >
          <CardHeader>
            <CardTitle className="text-xl">
              Combo (Sainik, JNV)Exams
            </CardTitle>
            <CardDescription>All Exams Courses</CardDescription>
          </CardHeader>
          <CardContent className="h-full">
            <div className="flex flex-col w-1/2 gap-2">
              <Button>SAINIK</Button>
              <Button className="" variant="secondary">
                JNV{" "}
              </Button>
              {/* <Button className="" variant="secondary">
                TUITIONS{" "}
              </Button> */}
            </div>

            {/* <div className="mt-25">
                <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
                  Explore Courses
                </Button>
              </div> */}
          </CardContent>
          <CardFooter className="flex justify-between mt-5">
            <Button className="w-full bg-button py-5 hover:shadow-xl shadow text-lg">
              Explore Courses
            </Button>
          </CardFooter>
        </Card>
        </Link>
        <Link href="/school-entrance-exams/tuition-classes" passHref>
        <Card
          className={`hover:shadow-xl bg-[url('../assets/images/home/tuition-img.png')] bg-no-repeat bg-right h-[414px]`}
        >
          <CardHeader>
            <CardTitle className="text-xl">Tuition Classes</CardTitle>
            <CardDescription>Class 4th to 10th</CardDescription>
          </CardHeader>
          <CardContent className="h-full">
            <div className="flex flex-col w-1/2 gap-2">
              <Button>CBSE Board</Button>
              <Button className="" variant="secondary">
                State Board{" "}
>>>>>>> Stashed changes
              </Button>
            </CardFooter>
          </Card>
        </Link>

        <Link href="/school-entrance-exams/jnv-school" passHref>
          <Card
            className="bg-[url('@/assets/images/home/jnv-img.png')] bg-no-repeat bg-right h-[414px] shadow-2xl transform -translate-y-2 transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] hover:-translate-y-3"
          >
            <CardHeader>
              <CardTitle className="text-xl">
                Jawahar Navodaya Vidyalaya Exams
              </CardTitle>
              <CardDescription>Class 6th & 9th</CardDescription>
            </CardHeader>
            <CardContent className="h-full">
              <div className="flex flex-col w-1/2 gap-2">
                <Button>Class 6th </Button>
                <Button variant="secondary">Class 9th</Button>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between mt-5">
              <Button className="w-full bg-button py-5 shadow text-lg">
                Explore Courses
              </Button>
            </CardFooter>
          </Card>
        </Link>

        <Link href="/school-entrance-exams/combo-batch-jnv-sainik" passHref>
          <Card
            className="bg-[url('@/assets/images/home/combo.png')] bg-no-repeat bg-right h-[414px] shadow-2xl transform -translate-y-2 transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] hover:-translate-y-3"
          >
            <CardHeader>
              <CardTitle className="text-xl">
                Combo (Sainik, JNV)Exams
              </CardTitle>
              <CardDescription>All Exams Courses</CardDescription>
            </CardHeader>
            <CardContent className="h-full">
              <div className="flex flex-col w-1/2 gap-2">
                <Button>SAINIK</Button>
                <Button variant="secondary">JNV</Button>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between mt-5">
              <Button className="w-full bg-button py-5 shadow text-lg">
                Explore Courses
              </Button>
            </CardFooter>
          </Card>
        </Link>

        <Link href="/school-entrance-exams/tuition-classes" passHref>
          <Card
            className="bg-[url('@/assets/images/home/tuition-img.png')] bg-no-repeat bg-right h-[414px] shadow-2xl transform -translate-y-2 transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] hover:-translate-y-3"
          >
            <CardHeader>
              <CardTitle className="text-xl">Tuition Classes</CardTitle>
              <CardDescription>Class 4th to 10th</CardDescription>
            </CardHeader>
            <CardContent className="h-full">
              <div className="flex flex-col w-1/2 gap-2">
                <Button>CBSE Board</Button>
                <Button variant="secondary">State Board</Button>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between mt-5">
              <Button className="w-full bg-button py-5 shadow text-lg">
                Explore Courses
              </Button>
            </CardFooter>
          </Card>
        </Link>
      </div>
    </section>
  );
}

export default ExploreCourses;
