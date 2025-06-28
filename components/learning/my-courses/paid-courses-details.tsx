"use client";
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { formatDistanceToNowStrict, parseISO, isValid } from 'date-fns';
import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const PiadCoursesDetails = ({ lectureDetails, subjectDetails, batchDoubts, quizDetails, batchCommunities }: { lectureDetails: any, subjectDetails: any, batchDoubts: any, quizDetails: any, batchCommunities: any }) => {
  const [activeTab, setActiveTab] = useState<
    'info' | 'lecture' | 'doubt' | 'quiz' | 'community' | 'announcement'
  >('info');
  const [showCommentPopup, setShowCommentPopup] = useState(false);
  const [showAskPopup, setShowAskPopup] = useState(false);


  const tabs: typeof activeTab[] = ['info', 'lecture', 'doubt', 'quiz', 'community', 'announcement'];

  return (
    <div className="p-4 space-y-6">
      {/* Heading */}
      <div className="content-wrapper">
        <h1 className="text-2xl font-bold text-gray-800">
          Genius Class 4th 2025-26 Complete Live Foundation Batch
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 border-b pb-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`capitalize px-4 py-2  cursor-pointer rounded-t-md text-sm font-medium transition-all ${activeTab === tab
              ? 'bg-orange-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Info Tab */}
      {activeTab === 'info' && (
        <div>
          <div className="info_wrapper space-y-4">
            <div className="info_upper">
              <h2 className="text-xl font-semibold text-gray-800">Course Description</h2>
              <div className="LAPTOP-btn mt-4">
                {/* <button className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-amber-600">
                hhh
              </button> */}
              </div>
            </div>
          </div>
          <div className="info_lower space-y-4">
            <p className="text-gray-600 text-base">
              This is a complete foundation batch for Class 4th students, designed to provide a comprehensive understanding of the core subjects. The course includes live interactive sessions, recorded lectures, and additional resources to enhance learning.
            </p>
            <p className="text-gray-600 text-base">
              The course covers subjects like Mathematics, Science, English, and Social Studies, ensuring a well-rounded education for young learners.
            </p>
            <p className="text-gray-600 text-base">
              Students will have access to a dedicated mentor who will guide them through the course, answer their queries, and provide personalized feedback.
            </p>
            <p className="text-gray-600 text-base">
              The course is structured to be engaging and interactive, with quizzes, assignments, and discussions to keep students motivated and involved.
            </p>
            <p className="text-gray-600 text-base">
              By the end of this course, students will have a solid foundation in the core subjects, preparing them for future academic challenges.
            </p>
          </div>
          <Card>
            <CardHeader className="bg-gray-100 text-gray-800 font-semibold">

              <h1>Today's Lectures</h1>

              {/* </div> */}
            </CardHeader>
            {lectureDetails?.todayLectures && (
              <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                {lectureDetails?.todayLectures.map((leacture: any, index: number) => (
                  <div
                    key={index}
                    className="w-full rounded-[12px] border border-gray-300 shadow-md p-2"
                  >
                    <img
                      src={leacture?.banner ?? ""}
                      alt="leacture"
                      className="w-full rounded-t-[12px]"
                    />
                    <hr className="mb-3" />
                    <h4 className="text-gray-500 flex justify-center font-bold ">
                      Complete Foundation leacture
                    </h4>

                    <div className="flex justify-between gap-2">

                      <Link
                        className="w-full"
                        href={
                          `my-courses/c/${leacture?.slug}`
                        }
                      >
                        <button className="w-full h-[46px] cursor-pointer rounded-[6px] border border-[#FF3D00] bg-[#FF3D00] text-white font-medium">
                          Lets Study
                        </button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}

      {/* Lecture Tab */}
      {activeTab === 'lecture' && (
        <div className="multibox-root space-y-6">
          <p className="text-gray-700 text-base">
          </p>

          <div className="subject-wrappper">
            <h4 className="text-lg font-semibold text-gray-800">
              Choose your favourite subject & start learning
            </h4>
            <p className="border border-gray-200 mt-4 mb-4" />
          </div>

          {/* Subject Container Grid */}

          <div className="subject-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 hover:gap-6 transition-all duration-300">
            {/* {subjectDetails?.subjects && subjectDetails?.subjects.length === 0 && (
            <p>No subjects available at the moment.</p>
          )} */}
            {subjectDetails.map((subject: any, index: number) => (

              // <Card key={index} className="subject-card">
              <Link
                // href={`/my-courses/subject/${subject.slug}`}
                href={`/learning/subject-details`}
                key={index}

                className="subject-box bg-white shadow rounded-lg hover:shadow-md transition-all duration-300">
                <div className="flex justify-center items-center p-4">
                  <img
                    src={subject?.icon}
                    alt={subject?.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                </div>
                <div className="items-center text-center p-4">
                  <p className="sub_name text-base font-medium text-gray-800">{subject?.title}</p>
                  <p className="chapter text-sm text-gray-600">{subject?.chapter} Lectures</p>
                </div>
              </Link>
              // </Card>
            ))}
          </div>
        </div>
      )}

      {/* ... inside the component ... */}
{activeTab === 'doubt' && (
  <div className="space-y-6 relative">
    <div className="flex gap-4 mb-4">
      <Button variant="default">All Doubts</Button>
      <Button variant="outline">My Doubts</Button>
    </div>

    {batchDoubts && batchDoubts.totalCounts > 0 ? (
      <div className="space-y-6">
        {batchDoubts.doubts.map((doubt: any, idx: number) => {
          const parsedDate = parseISO(doubt?.createdAt);
          const timeAgo = isValid(parsedDate)
            ? formatDistanceToNowStrict(parsedDate, { addSuffix: true })
            : "Invalid date";

          return (
            <Card
              key={idx}
              className="w-full border border-orange-200 rounded-xl shadow-sm transition hover:shadow-md"
            >
              <div className="flex flex-col p-4 gap-2">
                {/* Top - Avatar and User Info */}
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={doubt.user?.profilePhoto || '/assets/images/my-courses/doubt.png'} />
                    <AvatarFallback>{doubt.user?.name?.[0] || '?'}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-base text-gray-800">{doubt.user?.name || 'Anonymous'}</h3>
                    <p className="text-sm text-gray-500">{timeAgo}</p>
                  </div>
                </div>

                {/* Doubt Content */}
                <div className="mt-2">
                  <div className="flex gap-2 mb-2">
                    <Badge className="bg-orange-100 text-orange-700 border border-orange-300 text-xs">
                      {doubt.lectureName}
                    </Badge>
                    <Badge className="bg-gray-100 text-gray-600 border border-gray-300 text-xs">
                      {doubt.subject}
                    </Badge>
                  </div>
                  <p className="text-gray-800 text-base">{doubt.desc}</p>
                </div>

                <hr className="my-3" />

                {/* Footer Line - Icons */}
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 cursor-pointer">
                      ❤️ <span>Like</span>
                    </span>
                    <span
                      className="flex items-center gap-1 cursor-pointer"
                      onClick={() => setShowCommentPopup(true)}
                    >
                      💬 <span>Comment</span>
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-orange-600">
                    ⏳ <span>Pending</span>
                  </span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    ) : (
      <div className="flex flex-col items-center justify-center py-12 text-center border border-gray-200 rounded-lg">
        <img
          src="/assets/images/my-courses/doubt.png"
          alt="No doubts"
          className="w-20 h-20 mb-4"
        />
        <p className="text-gray-500 text-sm mb-4">No Doubts Found</p>
        <Button className="bg-orange-500 hover:bg-amber-600 text-white px-6 py-2 rounded-md">
          Ask Doubt
        </Button>
      </div>
    )}

    {/* Floating Ask a Doubt Button */}
    <button
      onClick={() => setShowAskPopup(true)}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full shadow-lg transition-all cursor-pointer"
    >
      <span className="text-lg">❓</span>
      <span className="font-semibold">Ask a Doubt</span>
    </button>

    {/* Comment Popup */}
    {showCommentPopup && (
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[1000]">
        <div className="bg-white w-full max-w-md p-6 rounded-xl relative">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Comments</h2>
          <hr className="mb-4" />
          <p className="text-gray-500 mb-4 text-center">No comment, be the first one to comment</p>
          <div className="flex items-center gap-2 border-t pt-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/avatar-user.png" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <input
              type="text"
              className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none"
              placeholder="Add a comment..."
            />
            <button className="text-orange-500 text-xl">📩</button>
          </div>
          <button
            className="absolute top-2 right-3 text-gray-400 hover:text-gray-600 text-2xl"
            onClick={() => setShowCommentPopup(false)}
          >
            &times;
          </button>
        </div>
      </div>
    )}

    {/* Ask a Doubt Popup */}
    {showAskPopup && (
      <div className="fixed inset-0 z-[999] bg-black bg-opacity-50 flex justify-center items-center">
        <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-xl relative space-y-4">
          <h1 className="text-2xl font-bold text-gray-800">Create a Post</h1>
          <hr />

          {/* Select Subject */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Subject</label>
            <select className="w-full p-2 border border-gray-300 rounded-md">
              <option>REASONING (SAINIK)</option>
              <option>ENGLISH (SAINIK)</option>
              <option>SCIENCE</option>
              <option>GK/GS</option>
              <option>MATHS</option>
            </select>
          </div>

          {/* Description Box */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tell us more about the issue</label>
            <textarea
              className="w-full h-32 p-3 border border-gray-300 rounded-md resize-none"
              placeholder="Describe your issue here..."
            ></textarea>
          </div>

          {/* Upload Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Attach Photos (Optional)</label>
            <div className="w-full h-36 border-2 border-dashed border-gray-300 rounded-md flex flex-col justify-center items-center cursor-pointer hover:border-orange-500">
              <span className="text-4xl text-gray-400">📷</span>
              <p className="text-sm text-red-500 mt-2">You can upload up to 1MB</p>
            </div>
          </div>

          <hr />

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowAskPopup(false)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md"
            >
              Submit
            </button>
          </div>

          {/* Close Icon */}
          <button
            onClick={() => setShowAskPopup(false)}
            className="absolute top-2 right-3 text-gray-400 hover:text-gray-600 text-xl"
          >
            &times;
          </button>
        </div>
      </div>
    )}
  </div>
)}

   



      {activeTab === 'quiz' && (
        <div className="quiz_wrapper space-y-6 px-4 py-6">  
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800">All Quizzes</h1>
            <p className="text-gray-500 mb-6">
              Total: {quizDetails?.data?.not_attempted?.length || 0} quizzes
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizDetails?.data?.not_attempted.map((quiz: any, index: number) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-orange-50 via-white to-white border border-orange-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xl font-bold">
                      📝
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{quiz.quiz_title}</h3>
                      <p className="text-sm text-gray-500">
                        {quiz.no_ques} Questions • {quiz.no_ques * quiz.eachQueMarks} Marks
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <span>
                      📅 {new Date(quiz.quiz_created_at).toLocaleDateString()}
                    </span>
                    <span className="font-medium">
                      ⏳ {quiz.time_duration} mins
                    </span>
                  </div>

                  <Button
                    className={`w-full mt-2  cursor-pointer ${quiz.is_attempted
                      ? 'bg-green-500 hover:bg-green-600'
                      : 'bg-orange-500 hover:bg-amber-600'
                      } text-white transition`}
                  >
                    {quiz.is_attempted ? 'View Quiz' : 'Start Quiz'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}



      {/* Community*/}
      {activeTab === 'community' && (
        <div className="space-y-6">
          {/* Buttons */}
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-orange-500 text-white rounded-full text-sm hover:bg-amber-600 transition">
              <span className="font-medium">All Posts</span>
            </button>
            <button className="px-4 py-2 bg-white-300 text-gray-800 rounded-full text-sm hover:bg-orange-500 transition">
              <span className="font-medium">My Posts</span>
            </button>
          </div>

          {batchCommunities && batchCommunities.totalCounts > 0 ? (
            <div className="w-full create-doubt-container flex flex-col items-center justify-center border border-gray-200 rounded-lg p-6 text-center shadow-sm">
              <div className="create-doubt mb-4">
                <h1 className='text-2xl font-bold'>All Doubts</h1>
                <p className='text-gray-500'>Total Doubts: {batchCommunities?.totalCounts}</p>
              </div>
              {batchCommunities.communities.map((community: any, index: number) => (
                <div key={index} className="w-full create-doubt-container flex flex-col items-center justify-center border border-gray-200 rounded-lg p-6 text-center shadow-sm">
                  <div className="create-doubt mb-4">
                    <img
                      src={community?.user?.profilePhoto || "/assets/images/my-courses/doubt.png"}
                      alt="community"
                      className="w-24 h-24 object-contain mx-auto"
                    />
                    <h1 className=''>{community?.user?.name}</h1>
                    <p className='text-gray-500'>{community?.createdAt}</p>
                  </div>

                  <p className="text-gray-600 text-base mb-4">{community.desc}</p>
                  {/* <button className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-amber-600 transition-all">
                  View Doubt
                </button> */}
                </div>
              ))}
              {/* <div className="w-1/4 create-doubt-container flex flex-col items-center justify-center border border-gray-200 rounded-lg p-6 text-center shadow-sm">
              <div className="create-doubt mb-4">
                <img
                  src="/assets/images/my-courses/doubt.png"
                  alt="doubt"
                  className="w-24 h-24 object-contain mx-auto"
                />
              </div>
              <p className="text-gray-600 text-base mb-4">No Any Doubt</p>
              <button className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-amber-600 transition-all">
                Ask Doubt
              </button>
            </div> */}
            </div>
          ) : (
            <div className="w-full create-doubt-container flex flex-col items-center justify-center border border-gray-200 rounded-lg p-6 text-center shadow-sm">
              <div className="create-doubt mb-4">
                <img
                  src="/assets/images/my-courses/doubt.png"
                  alt="doubt"
                  className="w-24 h-24 object-contain mx-auto"
                />
              </div>
              <p className="text-gray-600 text-base mb-4">No Doubts Found</p>
              <button className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-amber-600 transition-all">
                Ask Doubt
              </button>
            </div>
          )}
        </div>
      )}

      {/* Announcement tab */}

      {activeTab === 'announcement' && (
        <div className="announce_wrapper space-y-6">
          <div className="contentwrapper">
            <div className="announce_container flex justify-between gap-4">

              {/* Announcement Box 1 */}
              <div className="announce_box border w-1/2 border-gray-200 rounded-lg bg-white p-4 shadow-sm">
                <div className="announce_description">
                  <h2 className='text-2xl font-bold'>Dear Students</h2>
                  <p className="text-base font-medium">
                    Please note that <span className='text-xl font-bold'> today's class has been cancelled </span>
                    due to our team being occupied with the <span className='text-xl font-bold'> Sainik School Exam Result 2025.</span>
                  </p>
                  <br />
                  <p className="text-base font-medium">
                    We sincerely apologize for any inconvenience this may cause and appreciate your understanding.
                  </p>
                  <br />
                  <p className='font-bold'>Thank you,</p>
                  <p className='font-bold'>SD Campus</p>
                </div>
              </div>

              {/* Announcement Box 2 */}
              <div className="announce_box border w-1/2 border-gray-200 rounded-lg bg-white p-4 shadow-sm">
                <div className="announce_description">
                  <h2 className='text-2xl font-bold'>Dear Students</h2>
                  <p className="text-base text-gray-800 font-medium">
                    Due to some technical issues, <span className="font-bold">Juhi Ma'am class is cancelled today.</span>
                    We regret the inconvenience and will inform you soon about the rescheduled class.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PiadCoursesDetails;
