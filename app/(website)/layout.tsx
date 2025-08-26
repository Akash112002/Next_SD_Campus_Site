"use client";
import React from "react";
import Footer from "@/components/Footer";
import FlashNotice from "@/components/notification-popup/page";
import Header from "@/components/header";
// console.log("Render Website Layout");
function WebsiteLayout({
  children,
}:any) {
  return (
    // <div>
      
    <div className=" pt-16">
      {/* <div className="fixed"> */}
        <FlashNotice />
      {/* </div> */}
      <Header />
      {children}
      <Footer />
    </div>
    // </div>
  );
}

export default WebsiteLayout;
