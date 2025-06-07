import React, { useEffect, useState } from "react";
import Banner from "@/components/home/Banner";
import EducatorsSection from "../home/EducatorsSection";
import StudentSuccess from "../home/StudentSuccess";
import CourseTabs from "./courses-tabs";
import useFetch from "@/hooks/use-fetch";
import { getCategoriesPage } from "@/actions/home";
const AllCoursesPage = ({ param }: { param: any }) => {
  const {
    loading: loadingData,
    data: categoryData,
    fn: fnGetCategoriesPage,
  } = useFetch(getCategoriesPage);
  useEffect(() => {
    const getDta = async () => {
      await fnGetCategoriesPage(param);
    };
    getDta();

    //console.log(categoryData,"data");
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto">
      <p>idsigbib{categoryData && JSON.stringify(categoryData)}</p>
      {/* <Banner bannerData={bannerData} />
      <CourseTabs batchesData={batchesData} />
      <EducatorsSection teachersData={teachersData} />
      <StudentSuccess testimonalData={testimonalData} /> */}
    </div>
  );
};

export default AllCoursesPage;
