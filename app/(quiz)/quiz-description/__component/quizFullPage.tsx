"use client"
import React from "react";
import WeeklyTestPage from "@/components/learning/quiz/quiz";

function QuizFullPage({ quizId, batchSlug }: { quizId: any; batchSlug: any }) {
  return (
    <div>
      <WeeklyTestPage />
    </div>
  );
}

export default QuizFullPage;
