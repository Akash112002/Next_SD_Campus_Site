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

export default function Banner({ bannerData }: { bannerData: any }) {
  const [api, setApi] = React.useState<CarouselApi | null>(null);

  // Auto-slide every 5 seconds
  React.useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [api]);

  return (
    <div>
      <section className="px-2 sm:px-6 md:px-10">
        <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl">
          <Carousel setApi={setApi} opts={{ loop: true }}>
            <CarouselContent>
              {bannerData &&
                bannerData.map((item: any, index: number) => (
                  <CarouselItem key={index}>
                    <div className="relative h-[180px] xs:h-[220px] sm:h-[280px] md:h-[350px] lg:h-[414px] w-full group bg-white">
                      {/* Image */}
                      <Image
                        src={item?.url}
                        alt={`Banner ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-1000 ease-in-out group-hover:scale-105"
                        sizes="100vw"
                        priority
                      />

                      {/* Optional Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 z-10" />

                      {/* Optional Text Overlay (You can bind real data here too) */}
                      {/* <div className="absolute bottom-4 left-4 z-20 text-white text-xl font-semibold drop-shadow-lg">
                        Your Promo Text Here
                      </div> */}
                    </div>
                  </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="left-1 sm:left-2 z-30" />
            <CarouselNext className="right-1 sm:right-2 z-30" />
          </Carousel>
        </div>
      </section>
    </div>
  );
}