"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function FlashNotice() {
  const [visible, setVisible] = useState(true);
  const [entered, setEntered] = useState(false);

  // Trigger a simple enter transition on mount
  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Optional auto-hide (set to a duration in ms; 0 disables)
  useEffect(() => {
    const AUTO_HIDE_MS = 0; // e.g., 8000 for 8s
    if (!visible || !AUTO_HIDE_MS) return;
    const t = setTimeout(() => setVisible(false), AUTO_HIDE_MS);
    return () => clearTimeout(t);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Flash notice"
      className={[
        "w-full",
        "transition-all duration-300 ease-out",
        entered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2",
      ].join(" ")}
    >
      <div className="relative bg-orange-600 text-white px-3 md:px-6 py-3 md:py-4 shadow-md">
        <p className="text-sm sm:text-base md:text-xl font-semibold md:font-bold tracking-wide text-center leading-snug">
          Few Seats are Left! Admission for{" "}
          <span className="underline">Sainik &amp; JNV</span> are closing soon (till
          31st August 2025),{" "}
          <a
            href="https://www.sdcampus.com/school-entrance-exams"
            className="inline-block font-extrabold text-yellow-300 animate-bounce motion-reduce:animate-none"
            // Optional: slow the bounce a bit
            // style={{ animationDuration: "1.5s" }}
          >
            Enroll Now
          </a>
        </p>

        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close flash notice"
          className="absolute right-3 top-3 md:top-1/2 md:-translate-y-1/2 hover:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}