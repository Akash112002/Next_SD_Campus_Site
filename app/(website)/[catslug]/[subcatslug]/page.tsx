import React from "react";
import Subcat from "./__component/subcat";
async function SubCatPage({ params }: { params: { catslug: string; subcatslug: string } }) {
   const getParams = await params;
   console.log(getParams);
  return (
    <div>
      <h1>Sub Category Page</h1>
      <Subcat />
    </div>
  );
}

export default SubCatPage;
