"use client";
import React, { useState } from "react";
import Image from "next/image";

// Correct image import
import loginPopupImg from "@/assets/login-img/login-popup-img.png";

const MobilePopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-sm p-6 text-center relative">
        {/* Close Button */}
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
          onClick={() => setIsOpen(false)}
        >
          &times;
        </button>

        {/* Image */}
        <Image
          src={loginPopupImg}
          alt="Popup"
          width={100}
          height={100}
          className="mx-auto mb-4 rounded-full"
        />

        {/* Heading */}
        <h1 className="text-2xl font-bold mb-2">
          Welcome To <span className="text-primary">SD Campus!</span>
        </h1>
        <p className="mb-4 text-gray-600">
          Please enter your mobile number to Login
        </p>

        {/* Input */}
        <input
          type="tel"
          placeholder="Enter Mobile Number"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        {/* Button */}
        <button className="w-full bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600 transition mb-4">
          Send OTP
        </button>

        {/* Privacy Text */}
        <p className="px-8 text-xs text-gray-500 text-center">
          By signing up, you agree to our{" "}
          <span className="text-orange-500 font-semibold cursor-pointer">
            Privacy Policy
          </span>{" "}
          and{" "}
          <span className="text-orange-500 font-semibold cursor-pointer">
            Terms of Service
          </span>
        </p>
      </div>
    </div>
  );
};

export default MobilePopup;
