"use client";
import React, { useEffect, useState } from "react";
import Banner from "@/components/home/Banner";
import EducatorsSection from "../home/EducatorsSection";
import StudentSuccess from "../home/StudentSuccess";
import CourseTabs from "./courses-tabs";
// import useFetch from "@/hooks/use-fetch";
// import CheckoutModal from "../course-description/enroll";
// import MyCourses from "../course-description/validitymonths";
// import CheckoutModal from "../course-description/enroll";
import SainikSchoolPage from "../course-description/SainikSchoolPage";
// import { getCategoriesPage } from "@/actions/home";
const AllCoursesPage = ({ pageData }: { pageData: any }) => {
  const subcategory = pageData?.getAllCategory?.data ?? "";
  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* <p>idsigbib{pageData && JSON.stringify(pageData)}</p> */}
      <Banner bannerData={pageData?.getBanner?.data} />
      <CourseTabs
        categories={subcategory}
        batchesData={pageData?.getAllBatchesDetails?.data}
      />
      <EducatorsSection teachersData={pageData?.getAllStaff?.data} />
      {/* <CheckoutModal /> */}
      <SainikSchoolPage />
      <StudentSuccess testimonalData={pageData?.getAllTestimonal?.data} />
    </div>
  );
};

export default AllCoursesPage;
