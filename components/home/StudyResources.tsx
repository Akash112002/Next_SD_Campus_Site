"use client";
import * as React from "react";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Link from "next/link";
import { Button } from "@/components/ui/button";

import BookImg1 from "@/assets/images/home/books/SD0258.png";
import BookImg2 from "@/assets/images/home/books/SD0302.png";
import BookImg3 from "@/assets/images/home/books/SD0303.png";
import BookImg4 from "@/assets/images/home/books/SD0439.png";
import BookImg5 from "@/assets/images/home/books/SD0440.png";
import BookImg6 from "@/assets/images/home/books/SD0441.png";
import BookImg7 from "@/assets/images/home/books/SD0442.png";
import BookImg8 from "@/assets/images/home/books/SD0443.png";

const sliderImages = [
  BookImg1,
  BookImg2,
  BookImg3,
  BookImg4,
  BookImg5,
  BookImg6,
  BookImg7,
  BookImg8,
];

function StudyResources() {
  const [api, setApi] = React.useState<CarouselApi | null>(null);

  React.useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 3000); // autoplay every 3 seconds

    return () => clearInterval(interval); // clean up on unmount
  }, [api]);

  return (
    <section className="px-10 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">
          Study Resources for <span className="text-primary">Exam Preparation</span>
        </h1>
      </div>

      <Carousel setApi={setApi} className="rounded-xl">
        <CarouselContent>
          {sliderImages.map((img, index) => (
            <CarouselItem
              key={index}
              className="md:basis-1/2 lg:basis-1/4 flex justify-center"
            >
              <Link
                href="https://sdpublication.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                target="_blank"
                className="block"
              >
                <div className="perspective-[1500px]">
                  <Card
                    className="h-[423px] w-[276px] rounded-2xl transition-transform duration-500 ease-in-out transform hover:-rotate-x-2 hover:rotate-y-1 hover:-translate-y-2 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] border border-gray-200 bg-gradient-to-br from-[#ffffff] to-[#f4f4f4]"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <CardContent className="p-4 flex justify-center items-center h-[340px]">
                      <Image
                        src={img}
                        alt="Book"
                        className="rounded-lg object-contain w-full h-full"
                      />
                    </CardContent>
                    <CardFooter className="p-0">
                      <Button
                        className="w-full rounded-b-2xl bg-primary text-white py-5 text-lg font-semibold hover:brightness-110 hover:shadow-lg transition-all"
                      >
                        Buy Now
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2" />
        <CarouselNext className="right-2" />
      </Carousel>
    </section>
  );
}

export default StudyResources;
