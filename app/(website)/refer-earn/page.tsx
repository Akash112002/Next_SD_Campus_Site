"use client";
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  FaWhatsapp,
  FaBullhorn,
  FaUserFriends,
  FaHandHoldingUsd,
} from "react-icons/fa";

// Importing images correctly
import referEarnBanner from "@/assets/images/explore-imgs/refer-earn-banner.png";
import referralImage from "@/assets/images/explore-imgs/refer-earn-banner.png"; // ✅ Your image goes here

const ReferPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center p-8 space-y-8">

      {/* Header Banner */}
      <div className="w-[1020px] h-[150px] rounded-[12px] shadow bg-[#FFF8E5] p-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold">
          Earn Cash upto <span className="text-primary">₹20</span> in your bank account for Every Friend you refer
        </h2>
        <Image
          src={referEarnBanner}
          alt="Banner"
          width={150}
          height={100}
          className="rounded-md"
        />
      </div>

      {/* Image Section */}
      <div className="w-[1015px] h-[419px] bg-gray-100 rounded-[12px] overflow-hidden">
        <Image
          src={referralImage}
          alt="Referral Banner"
          width={1015}
          height={419}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Rewards & Referral Code Section */}
      <div className="flex space-x-4">
        {/* Total Rewards Box */}
        <div className="w-[494px] h-[141px] border rounded-[12px] p-4 flex flex-col justify-between">
          <h3 className="text-lg font-semibold">Total Rewards Earned</h3>
          <hr />
          <div className="flex justify-between items-center">
            <span className="text-red-600 text-2xl font-bold">₹0</span>
            <Button className="bg-white text-orange-600 border-orange-500 hover:bg-orange-600">
              Random Now
            </Button>
          </div>
        </div>

        {/* Share Referral Code Box */}
        <div className="w-[494px] h-[141px] border rounded-[12px] p-4 flex flex-col justify-between">
          <h3 className="text-lg font-semibold">Share Your Referral Code</h3>
          <div className="flex space-x-4 mt-2">
            <Button variant="outline">REF12345</Button>
            <Button className="flex items-right gap-2 justify-right bg-orange-500 text-white hover:bg-amber-600">
              <FaWhatsapp /> Invite Your Friends
            </Button>
          </div>
        </div>
      </div>

      {/* How it Works Section */}
      <div className="w-[1020px] h-[273px] border rounded-[12px] p-6 space-y-3">
        <h1 className="text-xl font-bold">How it Works?</h1>
        <hr />
        <div className="flex items-start gap-3">
          <FaBullhorn className="text-gray-600 mt-1" />
          <p>Share your referral code or link with your friends.</p>
        </div>
        <div className="flex items-start gap-3">
          <FaUserFriends className="text-gray-600 mt-1" />
          <p>Friends sign-up with your link or referral code.</p>
        </div>
        <div className="flex items-start gap-3">
          <FaHandHoldingUsd className="text-gray-600 mt-1" />
          <p>
            When your friend makes a purchase, you get ₹20 cashback from SD Campus.
            Your friends also get a discount on any purchase from SD Campus.
          </p>
        </div>
      </div>

      {/* Terms and Conditions Section */}
      <div className="w-[1013px] h-[159px] border rounded-[12px] p-6">
        <h1 className="text-xl font-bold">Terms and Conditions</h1>
        <hr className="my-2" />
        <p>
          Cashback will be credited to your registered mobile number +91xxxxxxxxxx. 
          You may change your number to get cashback in another mobile number.
        </p>
      </div>
    </div>
  );
};

export default ReferPage;
