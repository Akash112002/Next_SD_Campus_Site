"use client";
import React from "react";
import Footer from "@/components/Footer";
console.log("Render Website Layout");
function WebsiteLayout({
  children,
}:any) {
  return (
    <div>
      {children}
      <Footer />
    </div>
  );
}

export default WebsiteLayout;
