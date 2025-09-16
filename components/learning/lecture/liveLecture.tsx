"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, Info, FolderOpen, Star, Flag } from "lucide-react";
import { liveLectureAPI } from "@/api/subjectDetails";
import { useSearchParams } from "next/navigation";
import useFetch from "@/hooks/use-fetch";
import VideoPlayer from "./VideoPlayer";
import io from "socket.io-client";
import { getItem } from "@/lib/storage";
import JitsiComponent from "../../custom-video-player/JitsiComponent";
import { postReport, postRatings } from "@/actions/home";

const socket = io(
  process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3000"
);

type Comment = {
  text: string;
  avatar: string;
  name?: string;
  batchName?: string;
  batchId?: string;
};

export default function LiveLecture({ params }: { params: any }) {
  const [showComments, setShowComments] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "info" | "resources" | "rating" | "report"
  >("info");

  const searchParams = useSearchParams();
  const lectureId = searchParams.get("lectureId") as string;
  const batchSlug = searchParams.get("batchSlug") as string;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);

  const {
    loading,
    data: lecturesData,
    fn: fnGetLectures,
  } = useFetch(liveLectureAPI);

  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);

  let roomId = lecturesData?.data?.commonName;
  const details = JSON.parse(getItem("userProfile") as string);
  const name = `${details?.name || details?.FullName} (${details?.enrollId})`;
  const avatar = details?.profilePhoto || "/assets/images/avatar.png";

  const sendComment = () => {
    if (comment.trim()) {
      const newComment = {
        text: comment,
        name,
        roomId,
        avatar,
        batchName: lecturesData?.data?.batchDetails?.batchName || "",
        batchId: lecturesData?.data?.batchDetails?.batchId || "",
      };
      socket.emit(
        "send-message",
        newComment.text,
        newComment.name,
        newComment.roomId,
        newComment.avatar,
        newComment.batchName,
        newComment.batchId
      );
      setComment("");
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendComment();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendComment();
    }
  };

  useEffect(() => {
    fnGetLectures(lectureId, batchSlug);
  }, [lectureId, batchSlug]);

  useEffect(() => {
    if (!roomId) return;

    socket.emit("create", roomId);

    const handleReceiveMessage = (
      message: string,
      name: string,
      userIconUrl: string,
      batchName: string,
      batchId: string
    ) => {
      setComments((prev) => [
        ...prev,
        { text: message, name, avatar: userIconUrl, batchName, batchId },
      ]);
    };
    console.log(lecturesData);
    console.log(roomId);
    // Send joined message once
    setComment("Joined the lecture");
    sendComment();

    socket.on("receive-message", handleReceiveMessage);

    return () => {
      socket.off("receive-message", handleReceiveMessage);
    };
  }, [lecturesData]);

  // ✅ Conditional auto-scroll
  useEffect(() => {
    if (isAtBottom && containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [comments, isAtBottom]);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    const bottomThreshold = 50;
    setIsAtBottom(scrollHeight - scrollTop - clientHeight < bottomThreshold);
  };

  // Report
  const [reportText, setReportText] = useState("");
  const [reportStatus, setReportStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportText.trim()) return;
    setReportStatus("loading");
    try {
      await postReport(reportText);
      setReportStatus("success");
      setReportText("");
    } catch {
      setReportStatus("error");
    }
  };

  // Rating
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [ratingStatus, setRatingStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleRatingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || !reviewText.trim()) return;
    setRatingStatus("loading");
    try {
      await postRatings({ rating, review: reviewText });
      setRatingStatus("success");
      setRating(0);
      setReviewText("");
    } catch {
      setRatingStatus("error");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6 space-y-6 ">
      <div className="content-wrapper bg-white shadow-md p-4 rounded-md">
        <h1 className="text-2xl font-bold text-gray-800">
          {lecturesData?.data?.lectureTitle || "Lecture Title"}
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {lecturesData?.data?.link && (
          <div className="w-full lg:w-2/3 h-[220px] sm:h-[300px] md:h-[400px] lg:h-[500px] rounded-md shadow-md overflow-hidden">
            <VideoPlayer url={lecturesData.data.link} />
          </div>
        )}

        {/* Comments */}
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
            <div
              className="mt-4 flex flex-col gap-2 h-[220px] sm:h-[300px] md:h-[400px] lg:h-[400px] overflow-y-auto bg-gray-50 rounded-md p-2 break-words overflow-x-hidden"
              ref={containerRef}
              onScroll={handleScroll}
            >
              {comments
                .filter(
                  (c, i, arr) =>
                    i === 0 ||
                    !(c.text === arr[i - 1].text && c.name === arr[i - 1].name)
                )
                .map((c, i) => (
                  <div
                    key={i}
                    className={`flex ${
                      c.name === name ? "justify-end" : "justify-start"
                    } w-full mb-2`}
                  >
                    <div className="flex items-start gap-2 max-w-[80%]">
                      {c.name !== name && (
                        <img
                          src={c.avatar}
                          alt={c.name}
                          className="w-6 h-6 rounded-full mt-1"
                        />
                      )}
                      <div>
                        <div
                          className={`rounded-lg px-4 py-2 text-sm shadow ${
                            c.name === name
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          <span className="font-medium">{c.name}</span>
                          <div className="break-words">{c.text}</div>
                        </div>
                      </div>
                      {c.name === name && (
                        <img
                          src={c.avatar}
                          alt={c.name}
                          className="w-6 h-6 rounded-full mt-1"
                        />
                      )}
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* Input */}
          <div className="text-center text-gray-500 mt-12">
            <form
              className="flex gap-2 absolute bottom-4 left-0 right-0 bg-white p-2 rounded-md shadow-md"
              onSubmit={handleCommentSubmit}
            >
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm bg-white"
              />
              <button
                type="submit"
                className="flex-shrink-0 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md font-semibold shadow"
                disabled={!comment.trim()}
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8">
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

        <div className="mt-4">
          {lecturesData?.data && (
            <div>
              {activeTab === "info" && (
                <p className="text-black text-base">
                  <span className="font-bold">Topic : </span>{" "}
                  {lecturesData?.data?.lectureTitle}
                  <br />
                  <span className="font-bold">By : </span>
                  {lecturesData?.data?.teacher?.name}
                  <br />
                  <span className="font-bold">Subject : </span>
                  {lecturesData?.data?.subject?.title}
                  <br />
                  <span className="font-bold">Language : </span>
                  {lecturesData?.data?.language === "enhi"
                    ? "Hinglish"
                    : lecturesData?.data?.language === "en"
                    ? "English"
                    : lecturesData?.data?.language === "hi"
                    ? "Hindi"
                    : lecturesData?.data?.language}
                </p>
              )}

              {activeTab === "resources" &&
                lecturesData.data?.material?.fileLoc && (
                  <p className="text-gray-600">
                    <a
                      href={lecturesData.data.material.fileLoc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-orange-600 text-white px-2 py-1 rounded hover:bg-orange-700 transition cursor-pointer"
                    >
                      Download Resources
                    </a>
                  </p>
                )}

              {activeTab === "rating" && (
                <form
                  onSubmit={handleRatingSubmit}
                  className="space-y-4 bg-white p-4 rounded-md shadow"
                >
                  <h3 className="text-lg font-semibold text-gray-800">
                    ⭐ Rate this Lecture
                  </h3>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        onClick={() => setRating(star)}
                        className={`w-6 h-6 cursor-pointer ${
                          rating >= star ? "text-yellow-500" : "text-gray-300"
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.075 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                      </svg>
                    ))}
                  </div>
                  <textarea
                    rows={4}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Write your review here..."
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                  <button
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md font-semibold shadow disabled:opacity-50"
                    disabled={
                      ratingStatus === "loading" ||
                      rating === 0 ||
                      !reviewText.trim()
                    }
                  >
                    {ratingStatus === "loading"
                      ? "Submitting..."
                      : "Submit Rating"}
                  </button>
                  {ratingStatus === "success" && (
                    <p className="text-green-600 text-sm">
                      ✅ Rating submitted successfully.
                    </p>
                  )}
                  {ratingStatus === "error" && (
                    <p className="text-red-600 text-sm">
                      ❌ Failed to submit rating. Try again.
                    </p>
                  )}
                </form>
              )}

              {activeTab === "report" && (
                <form onSubmit={handleReportSubmit} className="space-y-4">
                  <label className="block text-sm font-medium text-gray-700">
                    Reason for Report
                  </label>
                  <textarea
                    rows={4}
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    placeholder="Describe the issue..."
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                  <button
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md font-semibold shadow disabled:opacity-50"
                    disabled={reportStatus === "loading" || !reportText.trim()}
                  >
                    {reportStatus === "loading"
                      ? "Submitting..."
                      : "Submit Report"}
                  </button>
                  {reportStatus === "success" && (
                    <p className="text-green-600 text-sm">
                      ✅ Report submitted successfully.
                    </p>
                  )}
                  {reportStatus === "error" && (
                    <p className="text-red-600 text-sm">
                      ❌ Failed to submit report. Try again.
                    </p>
                  )}
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
