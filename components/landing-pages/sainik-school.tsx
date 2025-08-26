"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import QueryForm from "@/components/home/QueryForm"; 
import EducatorsSection from "@/components/home/EducatorsSection";
import StudentSuccess from "@/components/home/StudentSuccess";

export default function SainikSchool() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="w-full border-b shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Image src="/logo.png" alt="Logo" width={50} height={50} />
            <nav className="flex items-center gap-6">
              <Link href="#" className="hover:text-orange-600 font-medium">
                All Courses
              </Link>
              <Link href="#" className="hover:text-orange-600 font-medium">
                About Us
              </Link>
            </nav>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            <Link href="https://wa.me/1234567890">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-500">
                <Image src="/icons/whatsapp.svg" alt="WhatsApp" width={20} height={20} />
              </div>
            </Link>
            <Link href="tel:+1234567890">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-600">
                <Image src="/icons/phone.svg" alt="Phone" width={20} height={20} />
              </div>
            </Link>
            <Link href="https://play.google.com">
              <Image src="/icons/playstore.png" alt="Play Store" width={40} height={40} />
            </Link>
            <button className="bg-orange-500 text-white px-4 py-2 rounded-md font-medium">
              Sign In
            </button>
          </div>
        </div>
      </header>


      {/* Card + Form Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between">
          <h2 className="text-xl font-bold mb-4">Get Started</h2>
          <p className="text-gray-600 mb-6">
            Fill out the form to register and explore more.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700">
              Learn More
            </button>
            <button className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
              Contact Us
            </button>
          </div>
        </div>

        {/* Form (from your component) */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <QueryForm/>
        </div>
      </section>

      {/* Other Components Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* <EducatorsSection teachersData={pageData?.getAllStaff?.data}/> */}
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* <StudentSuccess /> */}
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <Footer />
      </section>
    </div>
  );
}
