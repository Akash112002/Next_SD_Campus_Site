"use client";
import { useState } from "react";
import type { NextPage } from "next";

const tabs = [
    { id: "all", label: "ALL" },
    { id: "batches", label: "Batches for School Entrance Exams" },
    { id: "jnv", label: "JNV SCHOOL" },
    { id: "combo", label: "COMBO BATCH (JNV | SAINIK)" },
];

const SchoolEntranceExams = ({batchesData}:{batchesData:any}) => {
    const [activeTab, setActiveTab] = useState("all");
console.log(batchesData,"getbacthes");
    return (
        <div className="px-0 p-6 max-w-5xl mx-auto">
            <p className="text-gray-500 mb-2">Home &gt; School Entrance Exams</p>
            <h1 className="text-2xl font-bold mb-6">
                Batches for
                <span className="px-2 text-2xl text-orange-500">
                    School Entrance Exams
                </span>
            </h1>

            {/* Tabs */}
            <div className="flex space-x-4 border-b border-gray-200 mb-4">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`py-2 px-4 font-medium text-sm ${
                            activeTab === tab.id
                                ? "border-b-2 border-orange-600 text-black"
                                : "text-gray-600 hover:text-orange-500"
                        }`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="mt-4 text-gray-700">
                
                   {batchesData &&  batchesData?.batches.map((batch:any,index:number) => (
                    <div className="w-[335px] h-[497px] rounded-[12px] border border-gray-300 shadow-md p-2">
                        <img
                            src="/sample-image.jpg"
                            alt="Batch"
                            className="w-[310px] h-[400px] rounded-[8px] mx-auto mb-2"
                        />
                        <hr className="mb-3" />
                        <div className="flex justify-between px-1">
                            <button
                                className="w-[151.89px] h-[46px] rounded-[6px] border border-[#FF3D00] bg-white text-[#FF3D00] font-medium"
                            >
                                Explore
                            </button>
                            <button
                                className="w-[151.89px] h-[46px] rounded-[6px] border border-[#FF3D00] bg-[#FF3D00] text-white font-medium"
                            >
                                Buy Now
                            </button>
                        </div>
                    </div>
                   ))}
                
                {activeTab === "batches" && <p>Here are the dedicated batches for school entrance exams.</p>}
                {activeTab === "jnv" && <p>Explore JNV school entrance batches here.</p>}
                {activeTab === "combo" && <p>Combined JNV & SAINIK batch information.</p>}
            </div>
        </div>
    );
};

export default SchoolEntranceExams;
