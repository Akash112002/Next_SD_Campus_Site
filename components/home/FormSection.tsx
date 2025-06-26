"use client";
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
import QueryFormImg from "@/assets/images/home/queryform.png";
import QueryForm from "./QueryForm";
function FormSection() {
  return (
    <section className="px-10">
      <div className="flex flex-col lg:flex-row gap-8 items-center bg-(--footer-bg-color) mx-auto">
        <div className="w-1/2 p-10">
          <div className={`flex flex-col gap-6`}>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold flex justify-center">
                  Book A
                  <span className="text-primary flex justify-center"> Free Demo Session Now</span>
                </CardTitle>
                {/* <CardDescription>
                    Enter your email below to login to your account
                  </CardDescription> */}
              </CardHeader>
              <CardContent>
                <QueryForm />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative aspect-square w-full max-w-[450px]">
            <Image
              src={QueryFormImg}
              alt="Happy students learning"
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FormSection;
