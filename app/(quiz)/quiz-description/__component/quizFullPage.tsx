"use client";
import React, { useEffect } from "react";
import WeeklyTestPage from "@/components/learning/quiz/quiz";
import useFetch from "@/hooks/use-fetch";
import { getQuizzById } from "@/actions/home";

function QuizFullPage({ quizId, batchSlug }: { quizId: any; batchSlug: any }) {
  // Yahan api call karo main 10 min mein aat hoon

  const {
    loading: quizLoading,
    data: quizData,
    fn: fnGetQuizById,
  } = useFetch(getQuizzById);

  useEffect(() => {
    const fetchQuizInfo = async () => {
      const payload = {
        quizId,
        batchSlug,
      };
      await fnGetQuizById(payload);
    };
    fetchQuizInfo();
  }, []);
  // webContains/getQuizById  >> API banao in home.ts

  // Then call here using useFectch jaise client mein karte hain baaki call par bata doonga

  return <div>{quizData && <WeeklyTestPage quizeData={quizData} />}</div>;
}

export default QuizFullPage;
