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
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import BookImg from "@/assets/images/home/book.png";

function StudyResources() {
  const sliderImages = [
    "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
    "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
    "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
    "https://static.sdcampus.com/Banner/SD_Publication/TEACHING_EXAMS_1745495327.jpg",
    "https://static.sdcampus.com/Banner/tuition_dvcsx/web_1745926401.jpg",
  ];

  return (
    <section className="px-10">
      <div className="flex flex-row py-4">
        <h1 className="text-2xl py-2 -ml-2 font-semibold">
          Study Resources for
          <span className="text-primary"> Exam Preparation</span>
        </h1>
      </div>
      <Carousel className="rounded-lg shadow-lg">
        <CarouselContent>
          {sliderImages.map((img, index) => (
            <CarouselItem className="md:basis-1/2 lg:basis-1/4" key={index}>
              <Card className={`hover:shadow-xl p-0 gap-0`}>
                <CardContent
                  className="h-full p-0"
                  style={{
                    background: "linear-gradient(to bottom, #FFAE0B, #FFFFFF)",
                  }}
                >
                  <Image src={BookImg} alt="Books" />
                </CardContent>
                <CardFooter className="flex justify-between  p-0">
                  <Button className="w-full bg-primary py-5 hover:shadow-xl shadow text-lg">
                    Buy Now
                  </Button>
                </CardFooter>
              </Card>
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
