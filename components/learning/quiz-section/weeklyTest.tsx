"use client";

import Image from "next/image";
import { ArrowLeft, ClipboardList, Timer, CircleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function WeeklyTest() {
    const router = useRouter();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b">
      <ArrowLeft
        className="w-5 h-5 cursor-pointer"
        onClick={() => router.back()}
      />
      <h1 className="text-lg font-semibold">JNV Weekly Test (06 July 2025)</h1>
    </div>

      {/* Banner */}
      <div className="w-full relative h-60 md:h-72">
        <Image
          src="/weekly-test-banner.png" // Replace with actual banner image path
          alt="Weekly Test Banner"
          fill
          className="object-cover rounded-md"
        />
      </div>

      {/* Test Info */}
      <div className="bg-white shadow-md rounded-lg p-5 max-w-3xl mx-auto -mt-10 relative z-10">
        <h2 className="text-lg font-semibold mb-2">
          JNV Weekly Test (06 July 2025)
        </h2>
        <p className="text-gray-600 text-sm mb-4">
          This test contains multiple choice questions for Science, Language,
          Maths. Each question carries 1 mark.
        </p>

        {/* Test Details */}
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-lg text-purple-600 text-sm font-medium">
            <ClipboardList className="w-4 h-4" />
            20 Questions
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-lg text-purple-600 text-sm font-medium">
            <Timer className="w-4 h-4" />
            30 Mins
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-lg text-purple-600 text-sm font-medium">
            <CircleAlert className="w-4 h-4" />
            Negative Marks
          </div>
        </div>

        {/* Continue Button */}
        <div className="flex justify-end">
          <Link
            href="/test/start" // Change this route to actual test route
            className="bg-purple-600 text-white px-6 py-2 rounded-lg shadow hover:bg-purple-700 transition"
          >
            Continue
          </Link>
        </div>
      </div>
    </div>
  );
}
