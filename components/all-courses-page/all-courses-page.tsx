import React from "react";
import Banner from "@/components/home/Banner";
import EducatorsSection from "../home/EducatorsSection";
import StudentSuccess from "../home/StudentSuccess";
import CourseTabs from "./courses-tabs";
const AllCoursesPage = ({ bannerData,teachersData, testimonalData, batchesData }: { bannerData: any, teachersData: any, testimonalData: any, batchesData:any }) => {
    return (
        <div className="w-full max-w-7xl mx-auto">
          <Banner bannerData={bannerData} />
          <CourseTabs batchesData={batchesData} />
          <EducatorsSection teachersData={teachersData} />
          <StudentSuccess testimonalData={testimonalData} />
          
        </div>
      );
}

export default AllCoursesPage