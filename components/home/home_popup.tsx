"use client";
import React, { useEffect, useState } from "react";
import QueryForm from "./QueryForm"; // keep your form code in QueryForm.tsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

function JNVPopup() {
  const [showNotice, setShowNotice] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Show notice popup after 1 second
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotice(true);
    }, 1000);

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
              JNV Class 9 Entrance Exam application submission last date has
              been extended till{" "}
              <span className="font-semibold">7th October</span>.
            </p>
            <p className="text-red-600 font-medium">
              👉 Don’t miss this opportunity!
            </p>
            <a
              href="https://cbseitms.nic.in/2025/nvsix_9"
              target="_blank"
              className="text-blue-600 underline"
            >
              🔗 Apply here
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
          className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/20 z-50"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-2xl flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Left side image */}
            <div className="w-full md:w-1/2 flex justify-center">
              <img
                src="/BookDemo_.jpg" // place the image in your public folder
                alt="Book Demo"
                className="rounded-xl shadow-md object-contain max-h-[350px]"
              />
            </div>

            {/* Right side form */}
            <div className="w-full md:w-1/2">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl md:text-2xl text-orange-500 font-bold leading-snug">
                   School Entrance Exam Preparation - JNV & SAINIK
                </h2>

                <button
                  className="text-gray-500 hover:text-red-500"
                  onClick={() => setShowForm(false)}
                >
                  ✖
                </button>
              </div>

              {/* ✅ Wrapped in container for observer */}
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
