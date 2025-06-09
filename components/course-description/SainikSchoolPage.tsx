"use client";
import { useState } from "react";
import Image from "next/image";
import QueryForm from "../home/QueryForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
export default function SainikSchoolPage({
  batchDetails,
}: {
  batchDetails: any;
}) {
  console.log(batchDetails, "batch full view");
  const [selectedTab, setSelectedTab] = useState<"6" | "12">("6");

  return (
    <div className="min-h-screen flex flex-col items-center bg-white py-2">
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-6 shadow-lg rounded-2xl p-6 border">
        {/* Left Image */}
        <div className="md:w-1/2">
          <Image
            src={batchDetails.banner}
            width={515}
            height={290}
            alt="Sainik School"
            className="rounded-xl w-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 space-y-2">
          <h1 className="text-xl font-bold">{batchDetails?.batchName ?? ""}</h1>
          <p className="text-lg font-semibold">
            {batchDetails?.categoryDetails?.title} ({batchDetails?.batchId})
          </p>

          <p className=" text-gray-700">
            <span className="font-semibold">Targeted for: </span>
            <span className="">
              {batchDetails?.categoryDetails?.tags.join(",")}
            </span>
          </p>

          {/* 1st Row of Boxes */}
          <div className="grid grid-cols-3 gap-2 text-center items-center align-middle">
            {batchDetails &&
              batchDetails?.batchFeatures?.map((item: any, Index: number) => (
                <div
                  key={Index}
                  className="flex items-center gap-2 border p-2 rounded-xl text-sm font-medium shadow-sm capitalize"
                >
                  <Image width={30} height={30} src={item.icon} alt="Icon" />
                  {item?.feature}
                </div>
              ))}
          </div>

          {/* 2nd Row of Boxes */}
          {/* <div className="grid grid-cols-3 gap-3 text-center">
            {[
              "Community Group Discussion",
              "Notes & PDFs",
              "Announcements",
            ].map((text, idx) => (
              <div
                key={idx}
                className="border p-3 rounded-xl text-sm font-medium shadow-sm"
              >
                {text}
              </div>
            ))}
          </div> */}

          {/* Divider Line */}
          <hr className="my-4 border-gray-300" />

          {/* Validity Section */}
          <div className="flex items-center justify-between">
            <span className="font-semibold text-lg">Select Validity</span>
            <div className="text-right space-x-2">
              <span className="text-xl font-bold text-orange-600">₹7699</span>
              <span className="line-through text-gray-500">₹9899</span>
              <span className="text-green-600 font-medium text-sm">
                (22% OFF)
              </span>
            </div>
          </div>

          {/* Tabs and Enroll Button */}
          <div className="flex justify-between items-center mt-3">
            <div className="flex gap-2">
              {["6", "12"].map((month) => (
                <button
                  key={month}
                  onClick={() => setSelectedTab(month as "6" | "12")}
                  className={`px-4 py-2 rounded-full border font-medium ${
                    selectedTab === month
                      ? "bg-orange-500 text-white"
                      : "bg-white text-orange-500 border-orange-500 hover:bg-orange-100"
                  }`}
                >
                  {month} Months
                </button>
              ))}
            </div>

            <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition">
              Enroll Now
            </button>
          </div>
        </div>
      </div>

      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-6 shadow-lg rounded-2xl p-6 border">
        {/* Left Image */}
        <div className="md:w-1/2">
          {batchDetails?.description && (
            <div
              dangerouslySetInnerHTML={{ __html: batchDetails.description }}
            />
          )}
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 space-y-2">
           <div className={`flex flex-col gap-6`}>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">
                  Book A
                  <span className="text-primary"> Free Demo Session Now</span>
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
      </div>
    </div>
  );
}
