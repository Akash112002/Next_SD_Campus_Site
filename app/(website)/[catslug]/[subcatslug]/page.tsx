import { getBatchDetailsBySlug, getCategoriesPage } from "@/actions/home";
import React from "react";
import AllCoursesPage from "@/components/all-courses-page/all-courses-page";
import BatchDetails from "./__component/BatchDetails";
async function SubCatPage({
  params,
}: {
  params: { catslug: string; subcatslug: string };
}) {
  const getParams = await params;
  const resposeData = await getCategoriesPage(getParams);
  const checkBatchDetails = resposeData?.getAllBatchesDetails?.status;
  let batchInfo = null;
  if (checkBatchDetails === false) {
    batchInfo = await getBatchDetailsBySlug(getParams.subcatslug);
  }
  resposeData.batchDetails = batchInfo ?? [];
  return checkBatchDetails === true ? (
    <AllCoursesPage pageData={resposeData} />
  ) : (
    <BatchDetails pageData={resposeData} />
  );
}

export default SubCatPage;
