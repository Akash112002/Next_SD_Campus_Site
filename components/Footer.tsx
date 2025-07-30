import Link from "next/link";
import React from "react";
import {
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsTwitterX,
} from "react-icons/bs";
import { Button } from "./ui/button";
import Logo from "@/public/logo.png";
import PlayStoreImg from "@/assets/images/footer/playStore.png";
import QrImage from "@/assets/images/footer/qr-img.png";
import FooterSideImage from "@/assets/images/footer/footersideimage.png";
import Image from "next/image";

function Footer() {
  return (
    <footer className="bg-(--footer-bg-color)  text-gray-600  py-12 xl:px-20 lg:px-20 md:10 w-full">
      <div className="lg:px-18 xl:px-18 md:px-5 sm:px-10">
        {/* QR Code and App Download Section */}
        <div className="w-full flex sm:flex-col lg:flex-row md:flex-row items-end gap-0">
          <div className="w-full">
            <h3 className="text-2xl font-semibold ml-4">Scan The QR Code To</h3>
            <h3 className="text-xl text-primary font-semibold ml-4">
              Download Our App
            </h3>

            <div className="flex flex-col gap-3 mt-3 w-full">
              <div className="ml-4">
                <Image
                  width={200}
                  height={200}
                  src={QrImage}
                  alt="SD Campus App"
                />
              </div>
              <div className="ml-4">
                <Image
                  src={PlayStoreImg}
                  alt="SD Campus App"
                  width={200}
                  height={200}
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <Image src={FooterSideImage} alt="Sd Campus" />
          </div>
        </div>
        <hr className="border-1 border-gray-500 mb-4" />

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 mb-8 md:px-10 ml-4 md:ml-0">
          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">COMPANY</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-orange-600">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-orange-600">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-orange-600">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-orange-600">
                  Exams
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-lg font-semibold mb-4">POLICIES</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-orange-600"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/return-and-refund-policy" className="hover:text-orange-600">
                  Return & Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-orange-600">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-4">COURSES</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-orange-600">
                  Live Classes
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-orange-600">
                  Mock Tests
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-orange-600">
                  Study Material
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-orange-600">
                  Stationery Items
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4">OUR PRODUCTS</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-orange-600">
                  SD Campus Learning App
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-orange-600">
                  SD Parent App
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-1 border-gray-500 mb-5" />

        {/* Social Media Links */}
        <div className="flex flex-row justify-center gap-2 ml-4 md:ml-0">
          <div className="border-gray-700">
            Copyright © 2025-26 SD Empire EdTech Pvt. Ltd. All Rights Reserved.
          </div>
          <div className="flex space-x-2 text-center justify-center items-center">
            <Link
              href="https://www.facebook.com/sdcampus1?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
              className="text-gray-500 hover:text-orange-500"
            >
              <BsFacebook size={30} />
            </Link>
            <Link
              href="https://x.com/SdCampus?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
              className="text-gray-500 hover:text-orange-500"
            >
              <BsTwitterX size={30} />
            </Link>
            <Link
              href="https://www.instagram.com/sd_campus/?utm_source=campuswebsite&utm_medium=refer&utm_campaign=shareapp"
              className="text-gray-500 hover:text-orange-500"
            >
              <BsInstagram size={30} />
            </Link>
            <Link
              href="https://www.linkedin.com/company/sd-campus/"
              className="text-gray-500 hover:text-orange-500"
            >
              <BsLinkedin size={30} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
