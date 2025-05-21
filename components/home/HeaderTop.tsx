"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiPhoneCall, FiShoppingCart } from "react-icons/fi";
import { FaGooglePlay } from "react-icons/fa";

export default function HeaderTop() {
  const images = [
    "https://static.sdcampus.com/assets/AppBannerCompetitive_1720464678.jpg",
    "https://static.sdcampus.com/assets/AppBannerSchool_1720464797.jpg",
    "https://via.placeholder.com/276x423?text=Product+3",
    "https://via.placeholder.com/276x423?text=Product+4",
    "https://via.placeholder.com/276x423?text=Product+5",
    "https://via.placeholder.com/276x423?text=Product+6",

  ];

  const [current, setCurrent] = useState(0);
  const visibleCards = 4;

  const nextSlide = () => {
    if (current + visibleCards < images.length) {
      setCurrent(current + 1);
    }
  };

  const prevSlide = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  // State for the new slider after Inspired section
  const [inspiredSliderIndex, setInspiredSliderIndex] = useState(0);

  const inspiredNext = () => {
    if (inspiredSliderIndex < images.length - 1) {
      setInspiredSliderIndex(inspiredSliderIndex + 1);
    }
  };

  const inspiredPrev = () => {
    if (inspiredSliderIndex > 0) {
      setInspiredSliderIndex(inspiredSliderIndex - 1);
    }
  };

  return (
    <>
      {/* Navigation Bar */}
      <div className="bg-white shadow-md py-4 mb-6">
        <div className="container mx-auto flex items-center justify-between px-4 lg:px-32">
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt="Company Logo"
              className="h-10 w-10 object-cover"
            />
          </div>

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

            <Link
              href="/blog"
              className="hover:text-orange-600 transition duration-300"
            >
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
            {images.slice(0, 2).map((img, index) => (
              <div
                key={index}
                className={`${index === current ? "block" : "hidden"
                  } transition duration-500`}
              >
                <img
                  src={img}
                  alt={`Slide ${index + 1}`}
                  className="w-full h-48 md:h-64 lg:h-72 object-cover"
                />
              </div>
            ))}

            <button
              onClick={prevSlide}
              className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition"
              aria-label="Previous Slide"
            >
              &#10094;
            </button>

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
                <span className="text-gray-500 text-sm">
                  Course Image {course}
                </span>
              </div>
              <button className="mt-auto bg-gradient-to-r from-[#FFAA00] to-[#FF3D00] hover:opacity-90 text-white font-semibold py-2 px-4 rounded border border-[#FF5B27]">
                EXPLORE COURSES
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Course Features Section */}
      <div className="container mx-auto max-w-6xl px-4 lg:px-0 mb-20">
        <h4 className="text-2xl font-bold mb-6 text-gray-800">Course Features</h4>
        <div className="flex flex-col lg:flex-row gap-8 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 w-full lg:w-2/3">
            {[1, 2, 3, 4, 5, 6].map((feature) => (
              <div
                key={feature}
                className="h-[223px] bg-[#FFE7DF] rounded-[20px] flex items-center justify-center text-center text-gray-700 text-lg font-semibold w-full"
              >
                Feature Image {feature}
              </div>
            ))}
          </div>

          <div className="relative w-full lg:w-auto flex justify-center items-center">
            <div className="absolute top-[-146px] left-[-15px]">
              <img
                src="https://via.placeholder.com/214x178"
                alt="Top Overlay Image"
                className="w-[214px] h-[178.83px] rounded-xl object-cover"
              />
            </div>
            <img
              src="https://via.placeholder.com/302x609"
              alt="Main Side Image"
              className="w-[302.37px] h-[609px] rounded-xl object-cover"
            />
          </div>
        </div>
      </div>

      {/* Banner Placeholder Section */}
      <div className="w-full flex justify-center mt-12">
        <div className="w-full max-w-[1440px] h-[458px] bg-[#FFFDE9] flex items-center justify-center border border-dashed border-[#e0cda9] rounded-xl">
          <span className="text-gray-500 text-lg italic">
            Banner image will go here
          </span>
        </div>
      </div>

      {/* Product Card Carousel Section */}
      <div className="w-full flex justify-center mt-12">
        <div className="w-full max-w-[1440px] px-4 relative">
          <h4 className="text-2xl font-bold mb-6 text-gray-800">
            Study Resources for Exam Preparation.
          </h4>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 gap-6"
              style={{ transform: `translateX(-${current * 294}px)` }}
            >
              {images.map((img, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg overflow-hidden shadow-md flex-shrink-0"
                  style={{ width: "276px", height: "423px", borderRadius: "8px" }}
                >
                  <img
                    src={img}
                    alt={`Card ${index + 1}`}
                    className="w-full h-[360px] object-cover"
                  />
                  <div className="flex justify-center mt-4">
                    <button className="bg-gradient-to-r from-[#FFAA00] to-[#FF3D00] hover:opacity-90 text-white font-semibold py-2 px-6 rounded border border-[#FF5B27]">
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition z-10"
            aria-label="Previous"
            disabled={current === 0}
          >
            &#10094;
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition z-10"
            aria-label="Next"
            disabled={current + visibleCards >= images.length}
          >
            &#10095;
          </button>
        </div>
      </div>

      {/* Inspired Section */}
      <div className="w-full flex justify-center mt-12">
        <div className="max-w-[1440px] w-full px-4 lg:px-0 flex items-center justify-between">
          {/* Left Text (No visible container) */}
          <div className="w-[409px] h-[85px] flex flex-col justify-center">
            <div className="text-lg font-bold">
              <span className="text-black">Inspired Students </span>
              <span className="text-red-600">Inspired Results</span>
            </div>
            <div className="text-[9px] text-gray-700 mt-1 leading-4">
              Giving more To A Million Dreams,
              <br />
              A Million More To Go.
            </div>
          </div>

          {/* Right Image */}
          <div className="w-[305px] h-[305px]">
            <img
              src="https://via.placeholder.com/305"
              alt="Inspired Image"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* NEW Slider */}
      <div
        className="relative mx-auto mt-12"
        style={{ width: "1027.52px", height: "448px" }}
      >
        <div className="overflow-hidden rounded-lg shadow-lg">
          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(-${inspiredSliderIndex * 1027.52}px)`,
              width: `${images.length * 1027.52}px`,
              height: "448px",
            }}
          >
            {images.map((img, index) => (
              <div
                key={index}
                className="flex-shrink-0"
                style={{ width: "1027.52px", height: "448px" }}
              >
                <img
                  src={img}
                  alt={`Slide ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Prev Button */}
        <button
          onClick={inspiredPrev}
          className="absolute top-2 left-2 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition z-10"
          aria-label="Previous Slide"
          disabled={inspiredSliderIndex === 0}
        >
          &#10094;
        </button>

        {/* Next Button */}
        <button
          onClick={inspiredNext}
          className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-75 transition z-10"
          aria-label="Next Slide"
          disabled={inspiredSliderIndex === images.length - 1}
        >
          &#10095;
        </button>
      </div>
      {/* Custom Styled Container with 5 Cards */}
      <div className="w-full flex justify-center mt-20">
        <div className="w-[1440px] h-[483px] bg-[#F9FAFB] px-8 py-8 rounded-xl shadow-md">
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="flex flex-col items-center">
                <div
                  className="w-[185px] h-[219px] overflow-hidden"
                  style={{
                    borderTopLeftRadius: "60px",
                    borderTopRightRadius: "60px",
                    borderBottomRightRadius: "8px",
                    borderBottomLeftRadius: "8px",
                    backgroundColor: "#EEE",
                  }}
                >
                  <img
                    src={`https://via.placeholder.com/185x219?text=Image+${item}`}
                    alt={`Image ${item}`}
                    className="w-full h-full object-cover"
                    style={{
                      borderTopLeftRadius: "60px",
                      borderTopRightRadius: "60px",
                      borderBottomRightRadius: "8px",
                      borderBottomLeftRadius: "8px",
                    }}
                  />
                </div>
                <div className="mt-4 w-[185px] bg-white p-2 text-center shadow">
                  {/* Replace below line with your custom content */}
                  <p className="text-sm text-gray-700">Write your content here</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Wrapper must be relatively positioned */}
      <div className="relative">
        {/* Existing content (your 5 cards layout) goes here */}

        {/* Small Logo Positioned Absolutely */}
        <img
          src="https://via.placeholder.com/92" // Replace with actual logo URL
          alt="Small Logo"
          className="w-[92px] h-[92px] absolute"
        />
      </div>

      <div className="container mx-auto max-w-6xl px-4 lg:px-0 mb-16">
        <h4 className="text-2xl font-bold mb-6 text-gray-800">Student Success Stories</h4>
      </div>
      {/* Testimonial Section with Background */}
      <div className="w-full flex justify-center mt-20">
        <div className="w-[1440px] bg-[#F9FAFB] px-8 py-10 rounded-xl shadow-md">
          <div className="flex items-center gap-10">
            {/* Image Box */}
            <div>
              <img
                src="https://via.placeholder.com/388x361" // Replace with actual image URL
                alt="Student testimonial"
                className="w-[388px] h-[361px] object-cover rounded-[12px]"
              />
            </div>

            {/* Content Box */}
            <div className="max-w-[600px]">
              <p className="text-xl text-gray-800 leading-relaxed">
                <strong>SD Campus transformed my approach to the BPSC exam.</strong> The faculty's guidance, comprehensive study material, and regular mock tests were pivotal in my success. The personalized study plan kept me motivated and focused throughout my preparation. I couldn't have asked for a better learning experience!
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Three Small Cards Section */}
      <div className="w-full flex justify-center mt-20">
        <div className="w-[1440px] bg-[#F9FAFB] px-8 py-10 rounded-xl shadow-md">
          <div className="flex justify-center gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="w-[330px] h-[349px] border border-gray-300 rounded-[12px] p-[58px_24px]"
                style={{
                  paddingTop: "58px",
                  paddingBottom: "58px",
                  paddingLeft: "24px",
                  paddingRight: "24px",
                }}
              >
                {/* Replace this with your own content */}
                <div className="text-center text-gray-800">
                  <h3 className="text-lg font-semibold mb-4">Card Title {item}</h3>
                  <p className="text-sm">
                    This is a sample card. Add your own content like benefits, features, or testimonials here.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Impact Section */}
      <div className="w-full flex justify-center mt-20">
        <div className="w-[1440px] bg-[#F9FAFB] px-8 py-12 rounded-xl shadow-md flex gap-10 items-start">

          {/* Left Side Content */}
          <div className="flex flex-col">

            {/* Logo */}
            <img
              src="https://via.placeholder.com/92"
              alt="Logo"
              className="w-[92px] h-[92px] mb-8"
              style={{ marginTop: "32px", marginLeft: "208px" }}
            />

            {/* Title */}
            <div className="ml-[208px] mb-4">
              <h2 className="text-3xl font-bold text-black">
                Our <span className="text-red-600">Impact</span>
              </h2>
            </div>

            {/* Subtitle */}
            <div className="ml-[208px] max-w-md mb-10">
              <p className="text-lg text-gray-700">
                Making Education Affordable and Accessible across the Globe
              </p>
            </div>

            {/* 4 Small Boxes */}
            <div className="ml-[208px] flex flex-wrap gap-6 max-w-[400px]">
              {[1, 2, 3, 4].map((box) => (
                <div
                  key={box}
                  className="w-[188px] h-[99px] bg-white rounded-[4px] shadow-sm border border-gray-200 flex items-center justify-center text-sm text-gray-700"
                >
                  Box {box}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side Image */}
          <div className="mt-[-106px] ml-[-596px]">
            <img
              src="https://via.placeholder.com/652x407.png"
              alt="Impact Visual"
              className="w-[652px] h-[407.5px] object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
      {/* YouTube Section */}
      <div className="w-full flex justify-center mt-20">
        <div className="w-[1440px] px-8 text-center">

          {/* Heading */}
          <h5 className="text-3xl font-bold text-gray-900 mb-10">
            Stay Tune with{" "}
            <span className="text-red-600">Sd Campus YouTube</span>{" "}
            Channels
          </h5>

          {/* YouTube Thumbnails */}
          <div className="flex justify-center gap-6 flex-wrap">
            {[1, 2, 3].map((item) => (
              <img
                key={item}
                src="https://via.placeholder.com/330x167"
                alt={`YouTube Video ${item}`}
                className="w-[330px] h-[167px] rounded-[8px] object-cover"
              />
            ))}
          </div>
        </div>
      </div>
      {/* Final Frame Section */}
      <div className="w-full flex justify-center mt-20">
        <div className="w-[1440px] h-[958px]">
          <img
            src="https://via.placeholder.com/1440x958" // Replace with your actual image URL
            alt="Final Frame"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </>
  );
}
