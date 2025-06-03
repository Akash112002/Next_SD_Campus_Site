import React from "react";
import Banner from "@/components/home/Banner";
import EducatorsSection from "../home/EducatorsSection";
import StudentSuccess from "../home/StudentSuccess";
import CourseTabs from "./courses-tabs";
const AllCoursesPage = ({ bannerData,teachersData, testimonalData }: { bannerData: any, teachersData: any, testimonalData: any }) => {
    return (
        <div className="w-full max-w-7xl mx-auto">
          <Banner bannerData={bannerData} />
          <CourseTabs />
          <EducatorsSection teachersData={teachersData} />
          <StudentSuccess testimonalData={testimonalData} />
          
        </div>
      );
}

export default AllCoursesPage