"use client";
import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import headingUnderline from "@/assets/images/home/heading-underline.png";
import card1 from "@/assets/images/course-card/card1.png";
import card from "@/assets/images/course-card/card.png"
import ptm from "@/assets/images/course-card/ptm.png";
import dailypp from "@/assets/images/course-card/dailypp.png";
import card5 from "@/assets/images/course-card/card5.png";
import card6 from "@/assets/images/course-card/card6.png";
import MobileWithMsg from "@/assets/images/course-card/Course-Features.png";

function CourseFearure() {
  return (
    <section className="px-10">
      <div className="flex flex-row gap-2 text-2xl font-semibold py-5">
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
        <div className="w-full py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Card className="hover:shadow-xl transition-shadow h-full">
                  <CardContent className="p-4 flex flex-col bg-[#F2ECFF] items-center text-center h-full">
                    <div className="mb-4">
                      <Image
                        src={card}
                        width={200}
                        height={130}
                        alt="Feature"
                        className="w-full max-w-[253px] h-auto"
                      />
                    </div>
                    <p className="py-0 text-lg font-bold">Live & Recorded Classes</p>
                  </CardContent>
                </Card>
            
                <Card
                  className="hover:shadow-xl transition-shadow h-full"
                >
                  <CardContent className="p-4 flex flex-col bg-[#FFE7DF] items-center text-center h-full">
                    <div className="mb-4">
                      <Image
                        src={card1}
                        width={200}
                        height={130}
                        alt="Feature"
                        className="w-full max-w-[253px] h-auto"
                      />
                    </div>
                    <p className="py-4 text-lg font-bold">Mock Tests & Quizzes</p>
                  </CardContent>
                </Card>
                <Card
                  className="hover:shadow-xl transition-shadow h-full"
                >
                  <CardContent className="p-4 flex flex-col bg-[#FFE7DF] items-center text-center h-full">
                    <div className="mb-4">
                      <Image
                        src={ptm}
                        width={200}
                        height={130}
                        alt="Feature"
                        className="w-full max-w-[253px] h-auto"
                      />
                    </div>
                    <p className="py-4 text-lg font-bold">Parent-Teacher Meetings</p>
                  </CardContent>
                </Card>
                <Card
                  className="hover:shadow-xl transition-shadow h-full"
                >
                  <CardContent className="p-4 flex flex-col bg-[#F2ECFF] items-center text-center h-full">
                    <div className="mb-4">
                      <Image
                        src={dailypp}
                        width={200}
                        height={130}
                        alt="Feature"
                        className="w-full max-w-[253px] h-auto"
                      />
                    </div>
                    <p className="py-4 text-lg font-bold">Daily Practice Paper</p>
                  </CardContent>
                </Card>
                <Card
                  className="hover:shadow-xl transition-shadow h-full"
                >
                  <CardContent className="p-4 flex flex-col items-center bg-[#F2ECFF] text-center h-full">
                    <div className="mb-4">
                      <Image
                        src={card5}
                        width={200}
                        height={130}
                        alt="Feature"
                        className="w-full max-w-[253px] h-auto"
                      />
                    </div>
                    <p className="py-4 text-lg font-bold">Doubt Solve Sessions</p>
                  </CardContent>
                </Card>
                <Card
                  className="hover:shadow-xl transition-shadow h-full"
                >
                  <CardContent className="p-4 flex flex-col items-center bg-[#FFE7DF] text-center h-full">
                    <div className="mb-4">
                      <Image
                        src={card6}
                        width={200}
                        height={130}
                        alt="Feature"
                        className="w-full max-w-[253px] h-auto"
                      />
                    </div>
                    <p className="py-4 text-lg font-bold">Mentorship Programs</p>
                  </CardContent>
                </Card>
                
             
              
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
    </section>
  );
}

export default CourseFearure;
