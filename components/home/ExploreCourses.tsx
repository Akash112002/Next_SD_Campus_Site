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
  const tagsDescription = (subCategories: any) => {
    return subCategories
      .slice(0, 2)
      .map((subCat: any, idx: number) => (
        <span key={idx}>
          {subCat.title.replace(/school|class/gi, "").trim()}
        </span>
      ))
      .join(",");
  };
  // console.log(categoryData);
  return (
    <section className="px-10">
      <div className="flex flex-row py-4">
        {" "}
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
        {/* {categoryData &&
          categoryData.map((catInfo: any, Index: number) => (
            <Link key={`${catInfo.id}${Index}`} href={catInfo?.slug} passHref>
              <Card
                className={`hover:shadow-xl bg-[url('@/assets/images/home/sainikimg.png')] bg-no-repeat bg-right`}
              >
                <CardHeader>
                  <CardTitle className="text-xl">{catInfo?.name}</CardTitle>
                  <CardDescription>
                    Class {catInfo && tagsDescription(catInfo.subCategories)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-full min-h-50">
                  <div className="flex flex-col gap-2 w-30 text-center">
                    {catInfo.subCategories.slice(0, 2).map((subCat: any,index:number) => (
                      <span key={index} className="bg-blue-100 text-blue-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-blue-900 dark:text-blue-300">
                        {subCat.title.replace(/school/gi, "").trim()}
                      </span>
                    ))}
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
          ))} */}
        <Link href="/school-entrance-exams/sainik-school" passHref>
          <Card
            className={`hover:shadow-xl bg-[url('@/assets/images/home/sainikimg.png')] bg-no-repeat bg-right`}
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
        <Link href="/all-courses-page" passHref>
          <Card
            className={`hover:shadow-xl bg-[url('@/assets/images/home/jnv-img.png')] bg-no-repeat bg-right`}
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
        <Link href="/all-courses-page" passHref>
          <Card
            className={`hover:shadow-xl bg-[url('@/assets/images/home/tuition-img.png')] bg-no-repeat bg-right`}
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
        <Link href="/all-courses-page" passHref>
          <Card
            className={`hover:shadow-xl bg-[url('@/assets/images/home/combo.png')] bg-no-repeat bg-right`}
          >
            <CardHeader>
              <CardTitle className="text-xl">
                Combo (Sainik, JNV, Tuition)Exams
              </CardTitle>
              <CardDescription>All Exams Courses</CardDescription>
            </CardHeader>
            <CardContent className="h-full">
              <div className="flex flex-col w-1/2 gap-2">
                <Button>SAINIK</Button>
                <Button className="" variant="secondary">
                  JNV{" "}
                </Button>
                <Button className="" variant="secondary">
                  TUITIONS{" "}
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
      </div>
    </section>
  );
}

export default ExploreCourses;
