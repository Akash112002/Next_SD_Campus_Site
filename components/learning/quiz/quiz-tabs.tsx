"use client";
import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Timer } from "lucide-react";

const questions = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  question: `Q${i + 1}: Another name for cell membrane is?`,
  options: [
    "Plasma membrane",
    "Cell membrane",
    "Nuclear membrane",
    "Cytoplasm",
  ],
}));

export default function TestPage() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOptionChange = (option) => {
    setAnswers({ ...answers, [current]: option });
  };

  const clearOption = () => {
    const updated = { ...answers };
    delete updated[current];
    setAnswers(updated);
  };

  const formatTime = () => {
    const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const s = String(timeLeft % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const attemptedCount = Object.keys(answers).length;
  const skippedCount = questions.length - attemptedCount;

  return (
    <div className="min-h-screen p-4 bg-gray-100 relative">
      {/* Main card */}
      <div className="bg-white rounded-xl shadow p-4 max-w-4xl mx-auto relative z-0">
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm font-semibold">20 Questions :</p>
          <div className="flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-1 rounded-full">
            <Timer size={16} />
            <span>{formatTime()}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 bg-purple-100 p-3 rounded-md">
          {questions.map((_, index) => (
            <button
              key={index}
              className={`w-8 h-8 rounded-full text-sm font-medium ${
                index === current
                  ? "bg-purple-600 text-white"
                  : "bg-white text-purple-700 border border-purple-400"
              }`}
              onClick={() => setCurrent(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {/* Question */}
        <h2 className="mt-6 text-center font-semibold text-lg">
          {questions[current].question}
        </h2>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 px-4">
          {questions[current].options.map((opt, idx) => (
            <label
              key={idx}
              className="border rounded-lg p-4 flex items-center gap-2 cursor-pointer hover:shadow"
            >
              <input
                type="radio"
                name={`question-${current}`}
                checked={answers[current] === opt}
                onChange={() => handleOptionChange(opt)}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>

        {/* Clear Option */}
        <div className="text-right mt-4 px-4">
          <button
            onClick={clearOption}
            className="bg-purple-100 text-purple-700 text-sm px-3 py-1 rounded hover:bg-purple-200"
          >
            Clear Option
          </button>
        </div>

        {/* Footer Navigation */}
        <div className="flex justify-between items-center border-t mt-6 pt-4 px-4">
          <button
            disabled={current === 0}
            className="flex items-center gap-2 text-purple-700 disabled:opacity-50"
            onClick={() => setCurrent((prev) => Math.max(prev - 1, 0))}
          >
            <ChevronLeft /> Previous
          </button>

          <button
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full"
            onClick={() => setShowModal(true)}
          >
            Submit
          </button>

          <button
            disabled={current === questions.length - 1}
            className="flex items-center gap-2 text-purple-700 disabled:opacity-50"
            onClick={() =>
              setCurrent((prev) => Math.min(prev + 1, questions.length - 1))
            }
          >
            Next <ChevronRight />
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-80 text-center shadow-xl">
            <h2 className="font-semibold text-lg mb-4">
              Are you sure to submit the Quiz?
            </h2>
            <div className="flex justify-around text-sm font-medium mb-6">
              <div className="flex flex-col items-center text-blue-500">
                <span className="text-xl font-bold">{questions.length}</span>
                Total
              </div>
              <div className="flex flex-col items-center text-yellow-500">
                <span className="text-xl font-bold">{attemptedCount}</span>
                Attempted
              </div>
              <div className="flex flex-col items-center text-sky-400">
                <span className="text-xl font-bold">{skippedCount}</span>
                Skipped
              </div>
            </div>
            <div className="flex justify-around">
              <button
                className="text-gray-700 font-semibold"
                onClick={() => setShowModal(false)}
              >
                No
              </button>
              <button
                className="text-purple-600 font-semibold"
                onClick={() => {
                  setShowModal(false);
                  alert("Quiz submitted!");
                  // You can redirect or send data to API here
                }}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
