"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Calendar, Timer, AlertTriangle } from "lucide-react";

export default function WeeklyTestPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="relative w-full">
        <Image
          src="/weekly-test-banner.png" // Replace with actual banner path
          alt="Weekly Test Banner"
          width={1200}
          height={400}
          className="w-full object-cover"
        />
        <h1 className="absolute top-4 left-4 text-xl font-semibold">
          JNV Weekly Test (06 July 2025)
        </h1>
      </div>

      {/* Card Section */}
      <div className="max-w-3xl mx-auto mt-6 bg-white border rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-2">
          JNV Weekly Test (06 July 2025)
        </h2>
        <p className="text-gray-600 mb-4">
          This test contains multiple choice questions for Science, Language, Maths. Each question carries 1 mark.
        </p>

        {/* Info Boxes */}
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-lg text-orange-500">
            <Calendar className="w-5 h-5" />
            <span>20 Questions</span>
          </div>
          <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-lg text-orange-500">
            <Timer className="w-5 h-5" />
            <span>30 Mins</span>
          </div>
          <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-lg text-orange-500">
            <AlertTriangle className="w-5 h-5" />
            <span>Negative Marks</span>
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-right">
          <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6">
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
