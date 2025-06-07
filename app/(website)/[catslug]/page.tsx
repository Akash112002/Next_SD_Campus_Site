import { getCategoriesPage } from "@/actions/home";
import React from "react";

async function CategoryPage({ params }: { params: any }) {
  const getParams = await params;
  const resposeData = await getCategoriesPage(getParams);
  console.log(resposeData,"get params");
  return <div>hi</div>;
}

export default CategoryPage;
