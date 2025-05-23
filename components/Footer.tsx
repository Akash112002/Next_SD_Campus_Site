import React from "react";

function Footer() {
  return (
    <footer className=" w-full bg-(--footer-bg-color) text-(--footer-text-color) text-center py-4 bottom-0">
      <div className="bottom-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white-300 text-black-900">
            <b>COMPANY</b>
          </div>
          <div className="bg-white-300 text-black-900">
            <b>ONLINE COACHING</b>
          </div>
          <div className="bg-white-300 text-black-900">
            <b>POLICIES</b>
          </div>
          <div className="bg-white-300 text-black-900">
            <b>COURSES</b>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white-300 text-black-solid">Home</div>
          <div className="bg-white-300 font-40 text-black-solid">
            Sainik Online Coaching
          </div>
          <div className="bg-white-300 text-black-solid">
            Terms & Conditions
          </div>
          <div className="bg-white-300 text-black-solid">Live Classes</div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white-300 text-black-solid">About Us</div>
          <div className="bg-white-300 text-black-solid">
            JNV Online Coaching
          </div>
          <div className="bg-white-300 text-black-solid">
            Return & Refund Policy
          </div>
          <div className="bg-white-300 text-black-solid">Mock Tests</div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white-300 text-black-solid">Contact Us</div>
          <div className="bg-white-300 text-black-solid">
            Tuitions Exam Coaching
          </div>
          <div className="bg-white-300 text-black-solid">Privacy Policy</div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
        <p>&copy; 2025 SD Empire. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
