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
// import BookImg9 from "@/assets/images/home/books/book.png";

function StudyResources() {
  // const sliderImages = [
  //   "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
  //   "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
  //   "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
  //   "https://static.sdcampus.com/Banner/SD_Publication/TEACHING_EXAMS_1745495327.jpg",
  //   "https://static.sdcampus.com/Banner/tuition_dvcsx/web_1745926401.jpg",
  // ];

  const sliderImages = [
    BookImg1,
    BookImg2,
    BookImg3,
    BookImg4,
    BookImg5,
    BookImg6,
    BookImg7,
    BookImg8,
    // BookImg9,
  ];

  return (
    <section className="px-10 py-8">
      <div className="flex flex-row py-4">
        <h1 className="text-2xl font-semibold">
          Study Resources for
          <span className="text-primary"> Exam Preparation</span>
        </h1>
      </div>
      <Carousel className="rounded-lg shadow-lg">
        <CarouselContent>
          {sliderImages.map((img, index) => (
            <CarouselItem className="md:basis-1/2 lg:basis-1/4 object-cover rounded-2xl shadow-2xl border border-white" key={index}>
              <Link
                    target="_blank"
                    className="flex-row gap-2"
                    href="https://sdpublication.com/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
                  >
              <Card className={`hover:shadow-xl p-0 gap-0`}>
                <CardContent
                  className="h-full p-0 bg-white"
                  // style={{
                  //   background: "linear-gradient(to bottom, #FFAE0B, #FFFFFF)",
                  // }}
                >
                  <Image src={img} alt="Books" />
                </CardContent>
                <CardFooter className="flex justify-between  p-0">
                  <Button className="w-full bg-primary py-5 hover:shadow-xl shadow text-lg">
                    Buy Now
                  </Button>
                </CardFooter>
              </Card>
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
