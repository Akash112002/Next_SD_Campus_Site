"use server";
import React from "react";
import AllCoursesPage from "@/components/all-courses-page/all-courses-page";
import {
  getBanner,
  getAllTeachers,
  getAllTestimonal,
  getAllBatches,
} from "@/actions/home";

const AllCourses = async () => {
  const bannerData = await getBanner();
  const teachersData = await getAllTeachers({ limit: 25 });
  const testimonalData = await getAllTestimonal();
  const batchesData = await getAllBatches({
    categorySlug: "school-entrance-exams",
    subCategorySlug: "",
    limit: 100,
  });
  return (
    <AllCoursesPage
      bannerData={bannerData}
      teachersData={teachersData}
      testimonalData={testimonalData}
      batchesData={batchesData}
    />
  );
};
export default AllCourses;
