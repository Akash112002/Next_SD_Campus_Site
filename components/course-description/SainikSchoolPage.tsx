
'use client'; 
import { useState } from 'react';
import Image from 'next/image';

export default function SainikSchoolPage({batchDetails}:{batchDetails:any}) {
  console.log(batchDetails,"batch full view");
  const [selectedTab, setSelectedTab] = useState<'6' | '12'>('6');

  return (
    <div className="min-h-screen flex justify-center items-start bg-white p-6">
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-6 shadow-lg rounded-2xl p-6 border">
        
        {/* Left Image */}
        <div className="md:w-1/2">
          <Image
            src={batchDetails.banner}
            width={256}
            height={122}
            alt="Sainik School"
            className="rounded-xl w-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 space-y-4">
          <h1 className="text-2xl font-bold">Sainik School 2025-26 Complete Live Foundation</h1>
          <h1 className="text-xl font-semibold">Batch for Class 6th (SDB307)</h1>

          <p className="details_batch text-gray-700">
            <span className="font-semibold">Targeted for: </span>
            <span>Sainik School</span>
          </p>

          {/* 1st Row of Boxes */}
          <div className="grid grid-cols-3 gap-3 mt-4 text-center">
            {['Live & Record Classes', 'Doubt', 'Mock Test & Quizzes'].map((text, idx) => (
              <div key={idx} className="border p-3 rounded-xl text-sm font-medium shadow-sm">
                {text}
              </div>
            ))}
          </div>

          {/* 2nd Row of Boxes */}
          <div className="grid grid-cols-3 gap-3 text-center">
            {['Community Group Discussion', 'Notes & PDFs', 'Announcements'].map((text, idx) => (
              <div key={idx} className="border p-3 rounded-xl text-sm font-medium shadow-sm">
                {text}
              </div>
            ))}
          </div>

          {/* Divider Line */}
          <hr className="my-4 border-gray-300" />

          {/* Validity Section */}
          <div className="flex items-center justify-between">
            <span className="font-semibold text-lg">Select Validity</span>
            <div className="text-right space-x-2">
              <span className="text-xl font-bold text-orange-600">₹7699</span>
              <span className="line-through text-gray-500">₹9899</span>
              <span className="text-green-600 font-medium text-sm">(22% OFF)</span>
            </div>
          </div>

          {/* Tabs and Enroll Button */}
          <div className="flex justify-between items-center mt-3">
            <div className="flex gap-2">
              {['6', '12'].map((month) => (
                <button
                  key={month}
                  onClick={() => setSelectedTab(month as '6' | '12')}
                  className={`px-4 py-2 rounded-full border font-medium ${
                    selectedTab === month
                      ? 'bg-orange-500 text-white'
                      : 'bg-white text-orange-500 border-orange-500 hover:bg-orange-100'
                  }`}
                >
                  {month} Months
                </button>
              ))}
            </div>

            <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition">
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
