"use client";
import * as React from "react";
import Image from "next/image";
import QueryFormImg from "@/assets/images/home/books/book-demo.png";
import QueryForm from "./QueryForm";
import { Card, CardContent } from "@/components/ui/card";
function FormSection() {
  return (
    <section className="px-2 sm:px-6 overflow-hidden w-full">
      <div className="bg-(--footer-bg-color) mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card

            className={`rounded-xl border-none max-w-full p-0 bg-transparent shadow-none`}
          >
            <CardContent className="p-5 flex flex-col items-center text-center justify-between">
              <QueryForm />
            </CardContent>
          </Card>


          <Card

            className={`rounded-xl border-none max-w-full p-0 bg-transparent shadow-none`}
          >
            <CardContent className=" relative  text-center justify-between ">
              <div className="relative aspect-square w-full ml-4">
                <Image
                  src={QueryFormImg}
                  alt="Happy students learning"
                  height={300}
                  // width={100}
                  className="object-cover rounded-lg w-full"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      {/* <div className="relative w-full h-full lg:w-1/2 flex justify-center">
        <div className="relative w-full h-full max-w-[450px] flex flex-col justify-center">
          <h2 className="font-bold text-center whitespace-nowrap text-2xl mb-6">
            Book A{" "}
            <span className="text-primary">Free Demo Session Now</span>
          </h2>
          <QueryForm />
        </div>
      </div> */}

      {/* Image Section */}
      {/* <div className="relative w-full h-full lg:w-1/2 flex justify-center">
        <div className="relative aspect-square w-full h-full max-w-[500px] ml-4">
          <Image
            src={QueryFormImg}
            alt="Happy students learning"
            fill
            className="object-cover rounded-lg w-full"
          />
        </div>
      </div> */}

    </section>
  );
}

export default FormSection;
