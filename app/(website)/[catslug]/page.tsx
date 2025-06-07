import React from "react";

async function CategoryPage({ params }: { params: any }) {
  const getParams = await params;
  console.log(getParams,"cat slug ");
  return <div>hi</div>;
}

export default CategoryPage;
