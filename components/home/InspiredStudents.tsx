import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import secondBannerImg from "@/assets/images/home/secondBanner.png";
import Image from 'next/image';

function InspiredStudents() {
    const serverImage = "https://static.sdcampus.com/Banner/Result_Updated_Banner_1751635566.jpg";
    const sliderImages = [
    "https://static.sdcampus.com/Banner/Sainik_Result_Slide_1749297919.jpg",
    "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
    "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
    "https://static.sdcampus.com/Banner/school/web_1745926452.jpg",
    "https://static.sdcampus.com/Banner/SD_Publication/TEACHING_EXAMS_1745495327.jpg",
    "https://static.sdcampus.com/Banner/tuition_dvcsx/web_1745926401.jpg",
  ];
  return (
     <section className="py-2 px-4 sm:px-10">
        <div className="mb-4 text-left font-semibold break-words text-lg sm:text-xl md:text-2xl flex flex-col md:flex-row md:items-center md:gap-2">
          <span className="block md:inline">Quality Education.</span>
          <span className="text-primary font-semibold block md:inline">Record Breaking Results</span>
        </div>
        <div className="text-gray-500 py-2">
          {/* <p>
            Giving wings to a millions dreams,a million more to go
          </p> */}
        </div>

        <Carousel className="rounded-lg shadow-lg">
          <CarouselContent>
            {sliderImages.map((img, index) => (
              <CarouselItem key={index} className="flex justify-center">
                <Card className="hover:shadow-xl p-0 gap-0 rounded-xl border-none bg-white shadow-md flex items-center justify-center w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] mx-auto">
                  <CardContent className="flex items-center justify-center w-full h-full p-4">
                    <Image src={serverImage} width={400} height={250} alt="Books" className="object-contain w-full h-auto max-h-[180px] sm:max-h-[220px] md:max-h-[260px] rounded-lg" />
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </section>
  )
}

export default InspiredStudents
