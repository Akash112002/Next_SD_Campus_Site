"use client";
import React from "react";
import Banner from "@/components/home/Banner";
import EducatorsSection from "./home/EducatorsSection";
import ExploreCourses from "./home/ExploreCourses";
import CourseFearure from "./home/CourseFearure";
import FormSection from "./home/FormSection";
import StudyResources from "./home/StudyResources";
import InspiredStudents from "./home/InspiredStudents";

function Home() {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <Banner />
      <ExploreCourses />
      <CourseFearure />
      <FormSection />
      <StudyResources />
      <InspiredStudents />
      <EducatorsSection />
    </div>
  );
}

export default Home;
