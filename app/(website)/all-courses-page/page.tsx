import React from "react";
import AllCoursesPage from "@/components/all-courses-page/all-courses-page";
import { getBanner, getAllTeachers, getAllTestimonal } from "@/actions/home";
const AllCourses = async () => {
  const bannerData = await getBanner();
  const teachersData = await getAllTeachers({limit:25});
  const testimonalData = await getAllTestimonal();
  return (
    
      <AllCoursesPage bannerData={bannerData}  teachersData = {teachersData} testimonalData = {testimonalData} />
    
  );
};
export default AllCourses;