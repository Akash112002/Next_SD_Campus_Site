import React from "react";
import SainikSchoolPage from "@/components/course-description/SainikSchoolPage";
import EducatorsSection from "@/components/home/EducatorsSection";
import StudentSuccess from "@/components/home/StudentSuccess";
function BatchDetails({ pageData }: { pageData: any }) {
  return (
    <div>
      <SainikSchoolPage batchDetails={pageData?.batchDetails?.data} />
      <EducatorsSection teachersData={pageData?.getAllStaff?.data} />
      <StudentSuccess testimonalData={pageData?.getAllTestimonal?.data} />
    </div>
  );
}

export default BatchDetails;
