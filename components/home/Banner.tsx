"use client";

import React, { useRef, useEffect, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Image from "next/image";

interface BannerProps {
  bannerData: { url: string }[];
}

export default function Banner({ bannerData }: BannerProps) {
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    slides: {
      perView: 1,
    },
    created() {
      startAutoSlide();
    },
  });

  const timeout = useRef<NodeJS.Timeout | null>(null);
  const [pause, setPause] = useState(false);

  const clearNextTimeout = () => {
    if (timeout.current) clearTimeout(timeout.current);
  };
  

  const startAutoSlide = () => {
    clearNextTimeout();
    timeout.current = setTimeout(() => {
      if (!pause && instanceRef.current) {
        instanceRef.current.next();
      }
      startAutoSlide();
    }, 2000); // Slide every 2 seconds
  };

  useEffect(() => {
    startAutoSlide();
    return clearNextTimeout;
  }, [pause]);

  return (
    <section className="px-4 sm:px-10">
      <div
        ref={sliderRef}
        className="keen-slider rounded-lg shadow-lg overflow-hidden"
        onMouseEnter={() => setPause(true)}
        onMouseLeave={() => setPause(false)}
      >
        {bannerData?.map((item, index) => (
          <div key={index} className="keen-slider__slide number-slide">
            <div className="relative h-[414px] w-full bg-white flex items-center justify-center">
              <Image
                src={item?.url}
                alt={`Banner ${index + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
                priority={index === 0}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
