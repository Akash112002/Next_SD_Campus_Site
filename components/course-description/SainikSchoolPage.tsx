"use client";
import React, { useEffect, useState } from "react";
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
import MobilePopup from '@/components/popups/MobilePopup';
import Enroll from "./enroll";  
import ValidityMonths from "./validitymonths";


export default function SainikSchoolPage({
  batchDetails,
}: {
  batchDetails: any;
}) {
  console.log(batchDetails, "batch full view");
  const [availableTabs, setAvailableTabs] = useState<number[]>(batchDetails?.validities.map((validity: any) => validity.month) || []);
  const [selectedTab, setSelectedTab] = useState<number | null>(availableTabs.length > 0 ? availableTabs[0] : null);
  const [selectedValidity, setSelectedValidity] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [showEnroll, setShowEnroll] = useState(false);

  const [showValidityModal, setShowValidityModal] = useState(false);
  const handleOpenOverPopup = () => {
    setShowValidityModal(prev => !prev);
  }
  
  useEffect(() => {
    if (!batchDetails?.validities) return;

    const months = batchDetails.validities.map((v: { month: number }) => v.month);
    const uniqueSorted = Array.from(new Set(months) as Set<number>).sort((a, b) => b - a); // highest first
    setAvailableTabs(uniqueSorted);
    if (uniqueSorted.length > 0) {
      setSelectedTab(uniqueSorted[0]); // select highest month
 
    }
  }, [batchDetails]);

  useEffect(() => {
    if (!selectedTab || !batchDetails?.validities) return;
  
    const match = batchDetails.validities.find((v: any) => v.month === selectedTab);
    setSelectedValidity(match ?? null);
  }, [selectedTab, batchDetails]);
  
  useEffect(() => {
    if (batchDetails?.validities && batchDetails.validities.length > 0) {
      const highestValidity = batchDetails.validities.reduce((prev: any, current: any) => {
        return (prev.month > current.month) ? prev : current;
      });
      setSelectedValidity(highestValidity);
      setSelectedTab(highestValidity.month);
    }
  }, [batchDetails?.validities]);

  const handleOpenPopup = () => {
    if (!selectedValidity) {
      alert("Please select a validity option first.");
      return;
    }
    if (selectedValidity.month === 0) {
      alert("This batch is not available for enrollment.");
      return;
    }
    if(localStorage.getItem("authToken")){
      setShowEnroll(prev => !prev);
    }else {
      setShowModal(prev => !prev);
    }
  }
  
  return (
    <div className="min-h-screen flex flex-col items-center bg-white py-2">
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-6 shadow-lg rounded-2xl p-6 border">
        {/* Left Image */}
        <div className="md:w-1/2">
          <Image
            src={batchDetails?.banner??''}
            width={515}
            height={200}
            alt="Sainik School"
            className="rounded-xl w-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 space-y-2">
          <h1 className="text-2xl font-bold">{batchDetails?.batchName ?? ""}</h1>
          <p className="text-2xl font-semibold">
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
              <span className="text-xl font-bold text-orange-600">₹{Math.round(selectedValidity?.salePrice)}</span>
              <span className="line-through text-gray-500">₹{Math.round(selectedValidity?.regularPrice)}</span>
              <span className="text-green-600 font-medium text-sm">
                ({Math.round(((selectedValidity?.regularPrice - selectedValidity?.salePrice) / selectedValidity?.regularPrice) * 100)}% OFF)
              </span>
            </div>
          </div>

          {/* Tabs and Enroll Button */}
          <div className="flex justify-between items-center mt-3">
            <div className="flex gap-2">
              {batchDetails?.validities.filter((v: any) => availableTabs.includes(v.month)).map((validity: any) => (
                <button
                  key={validity.month}
                  onClick={() => setSelectedTab(validity.month)}
                  className={`px-4 py-2 cursor-pointer rounded-full border font-medium ${
                    selectedTab === validity.month  
                      ? "bg-orange-500 text-white"
                      : "bg-white text-orange-500 border-orange-500 hover:bg-orange-100"
                  }`}
                >
                  {validity.month}  {validity.month === 5 ? "Day" : "Month"}{validity.month > 1 ? "s" : ""}
                  <span className="text-xs ml-1 cursor-pointer">
                    /₹{Math.round(validity.salePrice)}
                  </span>
                </button>
              ))}
            </div>

            <button onClick={handleOpenPopup} className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition cursor-pointer">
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
      <MobilePopup isOpen={showModal} onClose={() => setShowModal(false)} />
      <ValidityMonths isOpen={showModal} onClose={() => setShowModal(false)} />
      <Enroll
        isOpen={showEnroll}
        onClose={() => setShowEnroll(false)}
        batchDetails={batchDetails}
        selectedValidity={selectedValidity}
        selectedTab={selectedTab}
      />
    </div>
  );
}
