"use client";

import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function FlashNotice() {
  const [visible, setVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  // Show banner immediately after mount
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    // NOTE: no "fixed" — this sits in normal flow and pushes content below
    <div
      ref={barRef}
      className="w-full overflow-hidden animate-slideDown"
      role="region"
      aria-label="Flash notice"
    >
      <div className="relative bg-orange-600 text-white px-3 md:px-6 py-3 md:py-4 shadow-md">
        <p className="text-sm sm:text-base md:text-xl font-semibold tracking-wide text-center leading-snug">
          Few Seats are Left! Admission for{" "}
          <span className="underline">Sainik &amp; JNV</span> are Closing Soon
          (Till 31st August 2025),{" "}
          <span className="font-extrabold">Enroll Now</span>
        </p>

        <button
          onClick={() => setVisible(false)}
          className="absolute right-3 top-3 md:top-1/2 md:-translate-y-1/2 hover:text-gray-200"
          aria-label="Close flash notice"
        >
          <X className="sm:size-10 md:size-5" />
        </button>
      </div>
    </div>
  );
}