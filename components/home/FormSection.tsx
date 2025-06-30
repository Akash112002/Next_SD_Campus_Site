"use client";
import * as React from "react";
import Image from "next/image";
import QueryFormImg from "@/assets/images/home/queryform.png";
import QueryForm from "./QueryForm";
function FormSection() {
  return (
    <section className="px-2 sm:px-6 py-10 md:px-10 overflow-hidden w-full">
      <div className="flex flex-col lg:flex-row gap-4 items-center bg-(--footer-bg-color) mx-auto">
        <div className="relative w-full h-full lg:w-1/2 flex justify-center">
          <div className="relative w-full h-full max-w-[450px] flex flex-col justify-center">
            <h2 className="font-bold text-center whitespace-nowrap text-2xl mb-6">
              Book A{" "}
              <span className="text-primary">Free Demo Session Now</span>
            </h2>
            <QueryForm />
          </div>
        </div>

        {/* Image Section */}
        <div className="relative w-full h-full lg:w-1/2 flex justify-center">
          <div className="relative aspect-square w-full h-full max-w-[500px] ml-4">
            <Image
              src={QueryFormImg}
              alt="Happy students learning"
              fill
              className="object-cover rounded-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FormSection;
