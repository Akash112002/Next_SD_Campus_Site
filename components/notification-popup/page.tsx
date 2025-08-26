"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function FlashNotice() {
  const [visible, setVisible] = useState(false);

  // Show banner after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 w-full z-50 animate-slideDown">
      <div className="bg-orange-600 text-white px-6 py-4 flex items-center justify-center shadow-md relative">
        <p className="text-xl md:text-2xl font-bold tracking-wide text-center leading-snug">
          Few Seats are Left! Admission for{" "}
          <span className="underline">Sainik & JNV</span> are Closing Soon (Till
          31st August 2025),{" "}
          <span className="font-extrabold">Enroll Now</span>
        </p>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-gray-200"
        >
          <X size={24} />
        </button>
      </div>
    </div>
  );
}
