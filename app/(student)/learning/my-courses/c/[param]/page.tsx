// "use server"
import React from 'react'
import PaidCoursesDetails from '@/components/learning/my-courses/paid-courses-details';
import { getMyCoursesByBatch } from "@/actions/home";

const LecturePage = async () =>  {
    const paramDetails = {
        batchSlug:"sainik-school-2025-26-complete-live-foundation-batch-for-class-6th"
    };
    const lectureDetails = await getMyCoursesByBatch(paramDetails);
    console.log(lectureDetails);
  return (
    <PaidCoursesDetails lectureDetails={lectureDetails} />
  )
}

export default LecturePage;
