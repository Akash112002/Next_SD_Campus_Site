"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, Info, FolderOpen, Star, Flag } from "lucide-react";
import { liveLectureAPI } from "@/api/subjectDetails";
import { useSearchParams } from "next/navigation";
import useFetch from "@/hooks/use-fetch";
import ReactPlayer from "react-player";
import YouTubePlayer from "./VideoPlayer";
import { YouTubeEmbed } from "@/components/ui/youtube-embed";
import { getYouTubeId } from "@/lib/youtube";
export default function LiveLecture({ params }: { params: any }) {
  const [showComments, setShowComments] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "info" | "resources" | "rating" | "report"
  >("info");

  const searchParams = useSearchParams();
  const lectureId = searchParams.get("lectureId") as string;
  const batchSlug = searchParams.get("batchSlug") as string;
  const {
    loading,
    data: lecturesData,
    fn: fnGetLectures,
  } = useFetch(liveLectureAPI);

  useEffect(() => {
    async function fetchLectures() {
      await fnGetLectures(lectureId, batchSlug);
    }

    fetchLectures();
  }, []);
  if (loading) {
    return <div>Loading...</div>;
  }

  console.log(lecturesData, "lecture data");

  const handleCommentSubmit = (event: React.FormEvent) => {
    event.preventDefault();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Video Title */}
      <div className="content-wrapper bg-white shadow-md p-4 rounded-md">
        <h1 className="text-2xl font-bold text-gray-800">
          {lecturesData?.data?.lectureTitle || "Lecture Title"}
        </h1>
      </div>

      {/* Video + Comments */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Video Player */}
        {lecturesData?.data?.link && (
          <div className="w-full lg:w-2/3 rounded-md shadow-md aspect-video">
            <YouTubePlayer
              url={lecturesData.data.link}
            />
            {/* <YouTubeEmbed
              videoId={getYouTubeId(lecturesData.data.link) as string}
              className="aspect-video"
            /> */}
            {/* <ReactPlayer
              src={lecturesData.data.link}
              width="100%"
              height="100%"
              controls
              playing={false}
              light={false}
              className="rounded-md"
            /> */}
          </div>
        )}
        {/* Live Comments */}
        <div className="lg:w-1/3 bg-gray-100 rounded-md shadow-md p-4 relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold text-gray-700">
              <MessageCircle className="w-5 h-5" />
              Live Comments
            </div>
            <button onClick={() => setShowComments(!showComments)}>
              {showComments ? "⬆️" : "⬇️"}
            </button>
          </div>

          {showComments && (
            <div className="mt-4 space-y-4 max-h-[300px] overflow-y-auto">
              <div className="flex items-start gap-2">
                <img
                  src="/assets/images/avatar.png"
                  className="w-8 h-8 rounded-full"
                  alt="User"
                />
                <div className="bg-white p-2 rounded-md shadow text-sm">
                  This class is awesome!
                </div>
              </div>

              <input
                type="text"
                placeholder="Write a comment..."
                className="w-full mt-2 border p-2 rounded-md text-sm"
              />
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8">
        {/* Responsive Tabs: scrollable on mobile, inline on desktop */}
        <div className="flex gap-2 sm:gap-6 border-b pb-2 overflow-x-auto scrollbar-hide -mx-2 px-2 sm:mx-0 sm:px-0">
          {[
            {
              key: "info",
              icon: <Info className="w-5 h-5 mr-1" />,
              label: "Info",
            },
            {
              key: "resources",
              icon: <FolderOpen className="w-5 h-5 mr-1" />,
              label: "Resources",
            },
            {
              key: "rating",
              icon: <Star className="w-5 h-5 mr-1" />,
              label: "Rating",
            },
            {
              key: "report",
              icon: <Flag className="w-5 h-5 mr-1" />,
              label: "Report",
            },
          ].map(({ key, icon, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`flex items-center gap-1 px-3 sm:px-4 py-2 rounded-t-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === key
                  ? "bg-orange-600 text-white"
                  : "text-gray-700 hover:text-orange-600"
              }`}
              style={{ minWidth: 90 }}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-4">
          {activeTab === "info" && (
            <p className="text-gray-600">
              📘 Video Description or Lecture Information here.
            </p>
          )}
          {activeTab === "resources" && (
            <p className="text-gray-600">
              📁 PDFs or Downloadables will be shown here.
            </p>
          )}
          {activeTab === "rating" && (
            <p className="text-gray-600">⭐ Users can rate this video here.</p>
          )}
          {activeTab === "report" && (
            <p className="text-gray-600">🚩 Report form will be here.</p>
          )}
        </div>
      </div>
    </div>
  );
}
