"use client";
import React, { useEffect } from "react";
import SainikSchoolPage from "@/components/course-description/SainikSchoolPage";
import EducatorsSection from "@/components/home/EducatorsSection";
import StudentSuccess from "@/components/home/StudentSuccess";

function BatchDetails({ pageData }: { pageData: any }) {
  useEffect(() => {
    const popup = window.open("/pop-up", "_blank", "width=600,height=400");
    if (popup) popup.focus();
  }, []);

  return (
    <div>
      <SainikSchoolPage batchDetails={pageData?.batchDetails?.data} />
      <EducatorsSection teachersData={pageData?.getAllStaff?.data} />
      <StudentSuccess testimonalData={pageData?.getAllTestimonal?.data} />
    </div>
  );
}

export default BatchDetails;
