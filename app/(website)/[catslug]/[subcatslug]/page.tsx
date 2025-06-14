// app/(website)/[catslug]/[subcatslug]/page.tsx

import { getBatchDetailsBySlug, getCategoriesPage } from "@/actions/home";
import React from "react";
import AllCoursesPage from "@/components/all-courses-page/all-courses-page";
import BatchDetails from "./__component/BatchDetails";

// Correct props type
type RouteParams = {
  params: {
    catslug: string;
    subcatslug: string;
  };
};

export default async function CategoryPage({ params }: RouteParams) {
  // Destructure params to get catslug and subcatslug
  
  const { catslug, subcatslug } = params;

  const resposeData = await getCategoriesPage(params);
  const checkBatchDetails = resposeData?.getAllBatchesDetails?.status;

  let batchInfo = null;

  if (checkBatchDetails === false) {
    batchInfo = await getBatchDetailsBySlug(subcatslug);
  }

  resposeData.batchDetails = batchInfo ?? [];

  return checkBatchDetails === true ? (
    <AllCoursesPage pageData={resposeData} />
  ) : (
    <BatchDetails pageData={resposeData} />
  );
}
// Note: The `getBatchDetailsBySlug` function is assumed to be defined in the `actions/home` module.
// It should fetch batch details based on the provided slug.
// Ensure that the `getCategoriesPage` function is also defined in the `actions/home` module.