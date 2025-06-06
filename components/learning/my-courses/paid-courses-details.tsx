"use client";
import { Card } from '@/components/ui/card';
import React, { useState } from 'react';

const PiadCoursesDetails = ({lectureDetails}: {lectureDetails:any}) => {
  const [activeTab, setActiveTab] = useState<
    'info' | 'lecture' | 'doubt' | 'quiz' | 'community' | 'announcement'
  >('info');

  const tabs: typeof activeTab[] = ['info', 'lecture', 'doubt', 'quiz', 'community', 'announcement'];
  const token = localStorage.getItem('authToken');
console.log(token);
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
            className={`capitalize px-4 py-2 rounded-t-md text-sm font-medium transition-all ${activeTab === tab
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
              <button className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-amber-600">
                hhh
              </button>
            </div>
          </div>
        </div>
        <div className="info_wrapper space-y-4">
        <div className="info_upper">
          <h2 className="text-xl font-semibold text-gray-800">Todays Classes</h2>
          <div className="LAPTOP-btn mt-4">
            {lectureDetails?.todayLectures.map((lectures:any,index:number) => (
              <Card className="w-1/4">
                {lectures?.teacher.name}
              </Card>
            ))}
            
          </div>
        </div>
      </div>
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
          <div className="subject-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <a href="/subject-details">
              <div className="subject-box flex items-center p-4 bg-white shadow rounded-lg hover:shadow-md transition-all duration-300">
                <img
                  src="@/assets/images/my-courses/hindi.png"
                  alt="Hindi"
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="sub_description ml-4">
                  <p className="sub_name text-base font-medium text-gray-800">Hindi (Tuition)</p>
                  <p className="chapter text-sm text-gray-600">3 Lectures</p>
                </div>
              </div>
            </a>

            {/* You can duplicate the subject-box above for more subjects */}
            <a href="/subject-details">
              <div className="subject-box flex items-center p-4 bg-white shadow rounded-lg hover:shadow-md transition-all duration-300">
                <img
                  src="/assets/images/my-courses/english.png"
                  alt="English"
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="sub_description ml-4">
                  <p className="sub_name text-base font-medium text-gray-800">English (Tuition)</p>
                  <p className="chapter text-sm text-gray-600">8 Lectures</p>
                </div>
              </div>
            </a>
            <a href="/subject-details">
              <div className="subject-box flex items-center p-4 bg-white shadow rounded-lg hover:shadow-md transition-all duration-300">
                <img
                  src="/assets/images/my-courses/maths.png"
                  alt="Hindi"
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="sub_description ml-4">
                  <p className="sub_name text-base font-medium text-gray-800">Maths (Tuition)</p>
                  <p className="chapter text-sm text-gray-600">2 Lectures</p>
                </div>
              </div>
            </a>
            <a href="/subject-details">
              <div className="subject-box flex items-center p-4 bg-white shadow rounded-lg hover:shadow-md transition-all duration-300">
                <img
                  src="/assets/images/my-courses/evs.png"
                  alt="Evs"
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="sub_description ml-4">
                  <p className="sub_name text-base font-medium text-gray-800">Evs (Tuition)</p>
                  <p className="chapter text-sm text-gray-600">2 Lectures</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      )}

      {/* Placeholder for other tabs */}
      {activeTab === 'doubt' && (
        <div className="space-y-6">
          {/* Buttons */}
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-orange-500 text-white rounded-full text-sm hover:bg-amber-600 transition">
              <span className="font-medium">All Doubt</span>
            </button>
            <button className="px-4 py-2 bg-white-300 text-gray-800 rounded-full text-sm hover:bg-orange-500 transition">
              <span className="font-medium">My Doubt</span>
            </button>
          </div>

          {/* Centered Doubt Box */}
          <div className="w-1/4 create-doubt-container flex flex-col items-center justify-center border border-gray-200 rounded-lg p-6 text-center shadow-sm">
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
          </div>
        </div>
      )}

      {/* quiz tab */}

      {activeTab === 'quiz' && (
        <div className="quiz_wrapper space-y-6 px-4 py-6">
          {/* Title Section */}
          <div className="content-wrapper">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">All Quizzes</h1>
            <div className="border border-gray-200 mb-4" />
          </div>

          {/* Quiz Container */}
          <div className="  quiz_container text-left text-xl text-black py-2 border border-dashed border-gray-300 rounded-md">
            No Quizzes found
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

          {/* Centered Doubt Box */}
          <div className=" w-1/4 create-doubt-container flex flex-col items-center justify-center border border-gray-200 rounded-lg p-6 text-center shadow-sm">
            <div className="create-doubt mb-4">
              <img
                src="/assets/images/my-courses/doubt.png"
                alt="doubt"
                className="w-24 h-24 object-contain mx-auto"
              />
            </div>
            <p className="text-gray-600 text-base mb-4">No posts Found</p>
            <button className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-amber-600 transition-all">
              Ask Doubt
            </button>
          </div>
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
