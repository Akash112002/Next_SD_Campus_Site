"use client";
import { useEffect, useState } from "react";
import type { NextPage } from "next";
import { Button } from "../ui/button";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
const tabs = [
  { id: "all", label: "ALL" },
  { id: "batches", label: "Batches for School Entrance Exams" },
  { id: "jnv", label: "JNV SCHOOL" },
  { id: "combo", label: "COMBO BATCH (JNV | SAINIK)" },
];

const SchoolEntranceExams = ({
  categories,
  batchesData,
}: {
  categories: any;
  batchesData: any;
}) => {
  const params = useParams();

  const matchedCategory = categories.find(
    (category: any) => category.slug === params.catslug
  );

  console.log(batchesData, "matched cated khdfjb");
  const [activeTab, setActiveTab] = useState("all");

	useEffect(() => {
		const subCat = params?.subcatslug;
		if (subCat) {
			// console.log(subCat, "Sub cat");
			setActiveTab(subCat.toString());
		}
	}, []);
	//   console.log(batchesData, "getbacthes");
	return (
		<section className="py-8 px-4 sm:px-10 bg-[#fffefb]">
			<p className="text-gray-500 mb-2">Home &gt;  {matchedCategory?.slug}</p>
			<h1 className="text-2xl font-bold mb-6">
				Batches for
				<span className="px-2 text-2xl text-orange-500">
				{matchedCategory?.slug}
				</span>
			</h1>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200 mb-4">
        <Link href={`/${matchedCategory?.slug}`}>
          <Button
            className={`py-2 px-4 font-medium text-sm ${
              activeTab === "all"
                ? "border-b-2 border-orange-600 hover:text-white text-white"
                : "text-gray-600 bg-white hover:text-white"
            }`}
            onClick={() => setActiveTab("all")}
          >
            All
          </Button>
        </Link>
        {matchedCategory &&
          matchedCategory?.subCategories?.map((tab: any) => (
            <Link
              href={
                params?.subcatslug
                  ? `${tab?.slug}`
                  : `${matchedCategory.slug}/${tab?.slug}`
              }
              key={tab.id}
            >
              <Button
                className={`py-2 px-4 font-medium text-sm ${
                  activeTab === tab.slug
                    ? "border-b-2 border-orange-600 hover:text-white"
                    : "text-gray-600 bg-white hover:text-white"
                }`}
                onClick={() => setActiveTab(tab.slug)}
              >
                {tab.title}
              </Button>
            </Link>
          ))}
      </div>

      {/* Tab Content */}
      <div className="mt-4 text-gray-700">
        {batchesData && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {batchesData?.batches.map((batch: any, index: number) => (
              <div
                key={index}
                className="w-full rounded-[12px] border border-gray-300 shadow-md p-2"
              >
                <img
                  src={batch?.banner ?? ""}
                  alt="Batch"
                  className="w-full rounded-t-[12px] object-cover"
                  style={{ height: "120px", maxHeight: "120px", minHeight: "100px" }}
                />
                <hr className="mb-3" />
                <h4 className="text-gray-500 flex justify-center font-bold ">
                  Complete Foundation Batch
                </h4>
                
                <div className="flex justify-between gap-2">
                  <Link
                    className="w-full"
                    href={
                      params?.subcatslug
                        ? `${batch.batchSlug}`
                        : `${matchedCategory.slug}/${batch.batchSlug}`
                    }
                  >
                    <button className="w-full h-[46px] rounded-[6px] border border-[#FF3D00] bg-white text-[#FF3D00] font-medium cursor-pointer">
                      Explore
                    </button>
                  </Link>
                  <Link
                    className="w-full"
                    href={
                      params?.subcatslug
                        ? `${batch.batchSlug}`
                        : `${matchedCategory.slug}/${batch.batchSlug}`
                    }
                  >
                    <button className="w-full h-[46px] cursor-pointer rounded-[6px] border border-[#FF3D00] bg-[#FF3D00] text-white font-medium">
                      Buy Now
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}


			{/* Tab Content */}
			<div className="mt-4 text-gray-700">
				{batchesData && (
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
						{batchesData?.batches.map((batch: any, index: number) => (
							<div
								key={index}
								className="w-full rounded-[12px] border border-gray-300 shadow-md p-2 "
							>
								{batch?.language === "en" && (
									// <div className="absolute top-2 right-2">
										<span className="bg-gradient-to-r from-red-600 from-red-200 text-[10px] sm:text-xs font-bold px-2 py-1 rounded shadow-md uppercase tracking-wide">
										English
										</span>
									// </div>
								) || (
									// <div className="absolute top-2 right-2">
										<span className="bg-gradient-to-r from-green-600 from-green-200 text-[10px] sm:text-xs font-bold px-2 py-1 rounded shadow-md uppercase tracking-wide">
											Hinglish
										</span>
									// </div>
								)}
								<img
									src={batch?.banner ?? ""}
									alt="Batch"
									className="w-full rounded-t-[12px]"
								/>
								<hr className="mb-3" />
								<h4 className="text-gray-500 flex justify-center font-bold ">
									{batch?.batchName}-{batch?.batchId}
								</h4>

								<div className="flex justify-between gap-2">
									<Link
										className="w-full"
										href={
											params?.subcatslug
												? `${batch.batchSlug}`
												: `${matchedCategory.slug}/${batch.batchSlug}`
										}
									>
										<button className="w-full h-[46px] rounded-[6px] border border-[#FF3D00] bg-white text-[#FF3D00] font-medium cursor-pointer">
											Explore
										</button>
									</Link>
									<Link
										className="w-full"
										href={
											params?.subcatslug
												? `${batch.batchSlug}`
												: `${matchedCategory.slug}/${batch.batchSlug}`
										}
									>
										<button className="w-full h-[46px] cursor-pointer rounded-[6px] border border-[#FF3D00] bg-[#FF3D00] text-white font-medium">
											Buy Now
										</button>
									</Link>
								</div>
							</div>
						))}
					</div>
				)}

				{activeTab === "batches" && (
					<p>Here are the dedicated batches for school entrance exams.</p>
				)}
				{activeTab === "jnv" && (
					<p>Explore JNV school entrance batches here.</p>
				)}
				{activeTab === "combo" && (
					<p>Combined JNV & SAINIK batch information.</p>
				)}
			</div>
		</section>
	);
};

export default SchoolEntranceExams;
