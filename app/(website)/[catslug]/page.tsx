import { getCategoriesPage } from "@/actions/home";
import React from "react";
import AllCoursesPage from "@/components/all-courses-page/all-courses-page";
async function CategoryPage({ params }: { params: any }) {
  const getParams = await params;
  const resposeData = await getCategoriesPage(getParams);
  // console.log(resposeData, "test api");
  return <AllCoursesPage pageData={resposeData} />;
}

export default CategoryPage;
