"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiPhoneCall, FiShoppingCart } from "react-icons/fi";
import { FaGooglePlay } from "react-icons/fa";

export default function HeaderTop() {
  // Images for slider
  const images = [
    "https://static.sdcampus.com/assets/AppBannerCompetitive_1720464678.jpg",
    "https://static.sdcampus.com/assets/AppBannerSchool_1720464797.jpg",
  ];

  // Slider state
  const [current, setCurrent] = useState(0);
  const length = images.length;

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  return (
    <>
      {/* Navigation Bar */}
      <div className="bg-white shadow-md py-4 mb-6">
        <div className="container mx-auto flex items-center justify-between px-4 lg:px-32">
          {/* Logo Section */}
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt="Company Logo"
              className="h-10 w-10 object-cover"
            />
          </div>

          {/* Navigation Menu */}
          <div className="flex items-center gap-4 lg:gap-6 font-medium text-black">
            <select className="bg-gray-100 p-2 rounded-lg">
              <option>Courses</option>
              <option>Math</option>
              <option>Science</option>
              <option>History</option>
            </select>

            <select className="bg-gray-100 p-2 rounded-lg">
              <option>Free Study Material</option>
              <option>PDFs</option>
              <option>Videos</option>
              <option>Quizzes</option>
            </select>

            <select className="bg-gray-100 p-2 rounded-lg">
              <option>Test Series</option>
              <option>Weekly Test</option>
              <option>Monthly Test</option>
              <option>Final Exam</option>
            </select>

            <Link href="/blog" className="hover:text-orange-600 transition duration-300">
              Blog
            </Link>

            <div className="text-orange-600 cursor-pointer">
              <FiShoppingCart size={24} />
            </div>

            <div className="flex items-center gap-2 text-orange-600 cursor-pointer">
              <FiPhoneCall size={24} />
              <span className="text-black">18002</span>
            </div>

            <div className="text-orange-600 cursor-pointer">
              <FaGooglePlay size={24} />
            </div>

            <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition">
              Sign In
            </button>
          </div>
        </div>
      </div>

      {/* Slider Card */}
      <div className="container mx-auto max-w-6xl mb-10 px-4 lg:px-0">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="relative">
            {images.map((img, index) => (
              <div
                key={index}
                className={`${
                  index === current ? "block" : "hidden"
                } transition duration-500`}
              >
                <img
                  src={img}
                  alt={`Slide ${index + 1}`}
                  className="w-full h-48 md:h-64 lg:h-72 object-cover"
                />
              </div>
            ))}

            {/* Left Arrow */}
            <button
              onClick={prevSlide}
              className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition"
              aria-label="Previous Slide"
            >
              &#10094;
            </button>

            {/* Right Arrow */}
            <button
              onClick={nextSlide}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition"
              aria-label="Next Slide"
            >
              &#10095;
            </button>
          </div>
        </div>
      </div>

      {/* Explore Courses Section */}
      <div className="container mx-auto max-w-6xl px-4 lg:px-0 mb-16">
        <h4 className="text-2xl font-bold mb-6 text-gray-800">Explore Courses</h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map((course) => (
            <div
              key={course}
              className="bg-white shadow-md rounded-xl p-4 flex flex-col justify-between"
            >
              <div className="h-40 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                {/* Placeholder for course image */}
                <span className="text-gray-500 text-sm">Course Image {course}</span>
              </div>
              <button className="mt-auto bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded">
                EXPLORE COURSES
              </button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-gradient-to-r from-orange-400 to-yellow-400 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:from-orange-500 hover:to-yellow-500 transition duration-300">
            Explore More Courses
          </button>
        </div>
      </div>
    </>
  );
}

