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

import Image from "next/image";

export default function Banner({bannerData}:{bannerData:any}) {

  console.log(bannerData,"get banner");
  // const sliderImages = [
  //   "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
  //   "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
  //   "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
  //   "https://static.sdcampus.com/Banner/SD_Publication/TEACHING_EXAMS_1745495327.jpg",
  //   "https://static.sdcampus.com/Banner/tuition_dvcsx/web_1745926401.jpg",
  // ];

  return (
    <>
      <section className="px-10">
        <Carousel className="rounded-lg shadow-lg">
          <CarouselContent>
            {bannerData && bannerData.map((item:any, index:number) => (
              <CarouselItem key={index}>
                <div className="relative h-64 w-full">
                  {" "}
                  {/* Container must have position:relative */}
                  <Image
                    src={item?.url}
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
      </section>

      {/* Rest banner will put here */}

      {/* {Educator section} */}

      {/* <div className="flex flex-col lg:flex-row gap-8 items-center bg-(--footer-bg-color)">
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
            ></Card>
            <Card
              className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
            ></Card>
            <Card
              className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
            ></Card>
            <Card
              className={`hover:shadow-xl bg-[url('@/assets/images/home/card-cone.png')] bg-no-repeat bg-right`}
            ></Card>
          </div>
        </div>
      </div> */}
    </>
  );
}
