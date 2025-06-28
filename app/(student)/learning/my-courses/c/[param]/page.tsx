// "use server"
import React from 'react'
import PaidCoursesDetails from '@/components/learning/my-courses/paid-courses-details';
import { getBatchDoubt, getMyCoursesByBatch, getQuizzDetailsByBatchId, getSubjectOfBatch, getBatchCommunities } from "@/actions/home";
const LecturePage = async ({ params }: {params:any}) =>  {
  const pathname = await params.param; // Use the param directly
  console.log("Lecture Page Slug:", pathname);
  const paramDetails = {
      batchSlug: pathname
  };

  const lectureDetails = await getMyCoursesByBatch(paramDetails);
  const subjectDetails = await getSubjectOfBatch(paramDetails);
  const batchParamDetails = {
    batchId: lectureDetails?.batchId,
    page: 1,
    pageSize: 10
  };
  const batchDoubts = await getBatchDoubt(batchParamDetails);
  const quizDetails = await getQuizzDetailsByBatchId(batchParamDetails);
  const batchCommunities = await getBatchCommunities(paramDetails);
  // console.log("Lecture Details:", lectureDetails);
  // console.log("doubt Details:", batchDoubts);
  // console.log("Quiz Details:", quizDetails);
  // console.log("Community Details:", batchCommunities);

  return (
    <PaidCoursesDetails lectureDetails={lectureDetails} subjectDetails={subjectDetails} batchDoubts={batchDoubts} quizDetails={quizDetails} batchCommunities={batchCommunities} />
  )
}

export default LecturePage;
