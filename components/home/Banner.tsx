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

      <h2>Card Design</h2>
      <div className="py-3 flex gap-2">
        <Card className="w-[350px] hover:shadow-xl">
          <CardHeader>
            <CardTitle>Create project</CardTitle>
            <CardDescription>
              Deploy your new project in one-click.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form>
              <div className="grid w-full items-center gap-4"></div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline">Cancel</Button>
            <Button>Deploy</Button>
          </CardFooter>
        </Card>
        <Card className="w-[350px] hover:shadow-xl">
          <CardHeader>
            <CardTitle>Create project</CardTitle>
            <CardDescription>
              Deploy your new project in one-click.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form>
              <div className="grid w-full items-center gap-4"></div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline">Cancel</Button>
            <Button>Deploy</Button>
          </CardFooter>
        </Card>
        <Card className="w-[350px] hover:shadow-xl">
          <CardHeader>
            <CardTitle>Create project</CardTitle>
            <CardDescription>
              Deploy your new project in one-click.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form>
              <div className="grid w-full items-center gap-4"></div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline">Cancel</Button>
            <Button>Deploy</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
