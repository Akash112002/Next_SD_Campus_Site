"use client";
import React from "react";
import Footer from "@/components/Footer";
import FlashNotice from "@/components/notification-popup/page";
import Header from "@/components/header";
import FloatingWidget from "@/components/floating-page/floating";

function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-stretch">
      {/* Flash banner (in normal flow — pushes header down) */}
      <FlashNotice />

      {/* Header stays below the banner; sticky keeps it visible on scroll */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/50">
        <Header />
      </div>

      {/* Page content */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <Footer />
      <FloatingWidget />
    </div>
  );
}

export default WebsiteLayout;