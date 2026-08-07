"use client";

import React, { useState } from "react";

interface QuizOption {
  id: string;
  text: string;
}

interface QuizData {
  question: string;
  options: QuizOption[];
  correctAnswerId: string;
}

export default function CheckYourUnderstanding({ data }: { data: QuizData }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);

  const isCorrect = selectedId === data.correctAnswerId;

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 my-12">
      <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Check Your Understanding</h3>
      <p className="text-[15px] text-gray-700 mb-6">{data.question}</p>
      
      <div className="space-y-3 mb-6">
        {data.options.map((option) => (
          <button
            key={option.id}
            onClick={() => {
              if (!isChecked) {
                setSelectedId(option.id);
              }
            }}
            className={`w-full text-left px-5 py-4 rounded-lg border text-[15px] flex items-center gap-4 transition-all ${
              selectedId === option.id 
                ? isChecked 
                  ? isCorrect 
                    ? "bg-green-50 border-green-500 text-green-900" 
                    : "bg-red-50 border-red-500 text-red-900"
                  : "bg-purple-50 border-purple-500 text-purple-900 shadow-[0_0_0_1px_rgba(139,92,246,1)]"
                : "bg-white border-gray-200 hover:border-gray-300 text-gray-700"
            } ${isChecked ? "cursor-default" : "cursor-pointer"}`}
          >
            <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 text-[12px] font-medium ${
              selectedId === option.id
                ? isChecked
                  ? isCorrect
                    ? "bg-green-500 border-green-500 text-white"
                    : "bg-red-500 border-red-500 text-white"
                  : "bg-purple-600 border-purple-600 text-white"
                : "border-gray-300 text-gray-500"
            }`}>
              {option.id}
            </div>
            {option.text}
          </button>
        ))}
      </div>

      <button
        onClick={() => setIsChecked(true)}
        disabled={!selectedId || isChecked}
        className={`px-5 py-2.5 rounded-lg text-[14px] font-medium transition-colors ${
          selectedId && !isChecked
            ? "bg-gray-900 hover:bg-gray-800 text-white"
            : "bg-gray-200 text-gray-500 cursor-not-allowed"
        }`}
      >
        Check Answer
      </button>

      {isChecked && (
        <div className={`mt-6 p-4 rounded-lg border ${isCorrect ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"}`}>
          <p className="text-[14px] font-medium">
            {isCorrect ? "Correct! Great job." : "Not quite. Try reviewing the lesson material."}
          </p>
        </div>
      )}
    </div>
  );
}
