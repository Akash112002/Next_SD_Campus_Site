import Link from "next/link";
import React from "react";
import {
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsTwitterX,
} from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { LiaLinkedin } from "react-icons/lia";
import { Button } from "./ui/button";
import Logo from "@/public/logo.png";
import PlayStoreImg from "@/public/playstore.png";
import Image from "next/image";

function Footer() {
  return (
    <footer className="bottom-0 w-full bg-(--footer-bg-color) text-(--footer-text-color) px-4">
      <div className="mx-auto">
        <div className="grid grid-flow-col gap-4">
          <div className="col-span-1 w-1/2">
            <Image src={Logo} width={50} height={50} alt="Logo" />
            <p>
              We understand that every student has different needs and
              capabilities, which is why we create such a wonderful and unique
              curriculum that is the best fit for every student.
            </p>
            <Image src={PlayStoreImg} width={100} height={100} alt="Logo" />
            <h3 className="text-lg font-bold">Follow US:</h3>
            <div className="flex space-x-3">
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                <BsFacebook size={20} />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                <BsTwitterX size={18} />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                <BsInstagram size={18} />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                <BsLinkedin size={18} />
              </Link>
            </div>
          </div>
          <div className="row-span-2">
            <div className="grid grid-cols-2 gap-2">
              <div className="w-full">
                <h3 className="text-lg font-semibold mb-4">COMPANY</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="hover:text-blue-600">
                    We understand that every student has different needs and capabilities, which is why we create such a wonderful and unique curriculum that is the best fit for every student.


                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Exams
                    </a>
                  </li>
                </ul>
              </div>

              {/* Courses Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4">COURSES</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Live Courses
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Mock Tests
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Study Material
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Stability Inputs
                    </a>
                  </li>
                </ul>
              </div>

              {/* Latest Online Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4">LATEST ONLINE</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Teaching Online Coaching
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Defence Online
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Police Exam Coaching
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      NYS Online Coaching
                    </a>
                  </li>
                </ul>
              </div>

              {/* Our Products Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4">OUR PRODUCTS</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      SD Campus Learning App
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      SD Parent App
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-1 border-gray-500"></hr>
        {/* Exam Books Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-3 mb-3">
          <div>
            <h4 className="font-medium mb-3">School Entrance Books</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm hover:text-blue-600">
                  CBSE Class 10 PTOG
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-blue-600">
                  CBSE Class 10 PTOG
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-blue-600">
                  CBSE Class 10 PTOG
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-3">Teaching Exam Books</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm hover:text-blue-600">
                  DSSSB
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-blue-600">
                  CTET
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-blue-600">
                  UP TEACHING
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-3">Defence Exam Books</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm hover:text-blue-600">
                  Delhi Police
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-blue-600">
                  Police MTS Books
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-blue-600">
                  Police MTS Books
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-3">Other Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm hover:text-blue-600">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-blue-600">
                  About us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-blue-600">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <hr className="border-1 border-gray-500"></hr>
        {/* Cookie and Social Section */}
        {/* <div className="flex flex-col md:flex-row justify-between items-center pt-6">
        

          <div className="flex items-center space-x-4">
            <span className="text-sm">Follow Us:</span>
            <div className="flex space-x-3">
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                <FaFacebook size={18} />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                <BsTwitterX size={18} />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                <BsInstagram size={18} />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                <LiaLinkedin size={18} />
              </Link>
            </div>
          </div>
        </div> */}

        {/* Copyright */}
      </div>
      <div className="text-center text-sm py-1">
        <p>Copyright © 2024 SD Campus EdTech Pvt. Ltd. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
