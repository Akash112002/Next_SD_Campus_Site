"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import login from "@/assets/login-img/login.png";
import {signup} from "@/actions/home"

// Correct image import
import loginPopupImg from "@/assets/login-img/login-popup-img.png";

const MobilePopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!mobile) {
      setError("Mobile number is required.");
      return;
    }
    setError("");
    console.log("Sending OTP to:", mobile);
    const data = {
      user_phone: mobile,
      utm_campaign: "direct",
      utm_medium: "signup",
      utm_source: "sdcampusweb",
      platform: "website",
    };
    const signupRes = await signup(data);
    localStorage.setItem("authToken", signupRes?.data);
    console.log(signupRes);
    router.push("/otp");
  };
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 bg-opacity-50 flex items-center justify-center">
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
        <form
          onSubmit={handleSubmit}
        >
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
            pattern="[0-9]{10}"
            maxLength={10}
            // className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={mobile}
            placeholder="Enter Mobile No"
            onChange={(e) => setMobile(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          {/* Button */}
          <button type="submit" className="w-full bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600 transition mb-4">
            Send OTP
          </button>
        </form>
        {/* Privacy Text */}
          <div>
            <p className="text-l py-2 text-center">
              By continuing, you agree to our {" "}
              <a href="https://www.sdcampus.com/privacy-policy">
                <span className="text-primary">Privacy Policy</span>
              </a> {" "}
              and {" "}
              <a href="https://www.sdcampus.com/terms-and-conditions">
                <span className="text-primary">Terms & Conditions</span>
              </a>
            </p>
          </div>
      </div>
    </div>
  );
};

export default MobilePopup;
