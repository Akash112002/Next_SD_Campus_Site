"use client";
import React, { useEffect, useState } from "react";
import QueryForm from "./QueryForm"; // keep your form code in QueryForm.tsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

function JNVPopup() {
  const [showNotice, setShowNotice] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Show notice popup after 0.5 second
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotice(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // ✅ Watch for success screen inside QueryForm
  useEffect(() => {
    if (showForm) {
      const observer = new MutationObserver((mutations) => {
        for (let mutation of mutations) {
          if (
            mutation.type === "childList" &&
            mutation.target instanceof HTMLElement &&
            mutation.target.innerText.includes("Demo Booked!")
          ) {
            // Close form popup automatically after short delay
            setTimeout(() => {
              setShowForm(false);
            }, 1500);
          }
        }
      });

      const formContainer = document.getElementById("query-form-container");
      if (formContainer) {
        observer.observe(formContainer, { childList: true, subtree: true });
      }

      return () => observer.disconnect();
    }
  }, [showForm]);

  return (
    <>
      {/* Notice Popup */}
      {showNotice && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/20 z-50"
        >
          <div className="bg-white p-6 rounded-2xl shadow-lg max-w-md w-full text-center space-y-4">
            <h2 className="text-xl font-bold text-gray-800">Dear Students,</h2>
            <p className="text-gray-600">
             <span className ="font-semibold"> The Application for the UP Sainik School Entrance Exam is now LIVE{" "}</span>
              {/* <span className="font-semibold">7th October</span>. */}
            </p>
            <p className="text-red-600 font-medium">
              Don't miss this golden opportunity to study in India's top Sainik School!
            </p>
            {/* <div className="bg-white p-6 rounded-2xl shadow-lg max-w-md w-full text-center space-y-4"> */}
              <span className ="font-semibold"> 📅 Last Date to Apply: 20th October, 5:00 PM{" "}</span><br/>
              <span className ="font-semibold"> 🕒 With Late Fee of ₹2000: 31st October, 5:00 PM{" "}</span><br/>
            {/* </div> */}
            <a
              href="https://upsainikschool.org/entranceexam2025/public/"
              target="_blank"
              className="text-blue-600 underline"
            >
              🔗 Apply Now
            </a>

            <div className="flex justify-center gap-3 mt-4">
              <Button
                className="bg-green-500 hover:bg-green-600 text-white"
                onClick={() => {
                  setShowNotice(false);
                  setShowForm(true);
                }}
              >
                Got It
              </Button>
              <Button
                className="bg-gray-400 hover:bg-gray-500 text-white"
                onClick={() => {
                  setShowNotice(false);
                  setShowForm(true);
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Form Popup */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-2 py-4"
        >
          {/* Scrollable container for mobile */}
          <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-md md:max-w-2xl mx-auto p-4 sm:p-6 flex flex-col sm:flex-row gap-6 max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              className="absolute top-1 right-1 p-1 hover:bg-red-100 text-gray-600 hover:text-red-600 transition-colors font-bold text-4xl"
              onClick={() => setShowForm(false)}
              aria-label="Close"
            >
              <X className="w-7 h-7" />
            </button>

            {/* Left Side Image (hidden on very small screens if needed) */}
            <div className="w-full sm:w-1/2 flex-shrink-0 mr-0.5 md:mr-0">
              <img
                src="/BookDemo_.jpg"
                alt="Book Demo"
                className="w-full object-cover rounded-xl shadow-md"
              />
            </div>

            {/* Right Side Form */}
            <div className="w-full sm:w-1/2">
              <h2 className="text-lg sm:text-xl md:text-2xl text-orange-500 font-bold leading-snug mb-4 text-center sm:text-left">
                School Entrance Exam Preparation - JNV & SAINIK
              </h2>
              <div id="query-form-container">
                <QueryForm />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}

export default JNVPopup;
