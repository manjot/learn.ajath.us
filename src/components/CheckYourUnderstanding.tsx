"use client";

import React, { useState } from "react";
import { Check, ChevronUp, ChevronDown } from "lucide-react";

interface QuizOption {
  id: string;
  text: string;
}

interface QuizData {
  question: string;
  options: QuizOption[];
  correctAnswerIds: string[];
  explanation?: string;
}

export default function CheckYourUnderstanding({ data }: { data: QuizData }) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [showExplanation, setShowExplanation] = useState(true); // default to true based on screenshot

  const isFullyCorrect = 
    selectedIds.length === data.correctAnswerIds.length && 
    selectedIds.every(id => data.correctAnswerIds.includes(id));

  const toggleSelection = (id: string) => {
    if (isChecked) return;
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleTryAgain = () => {
    setSelectedIds([]);
    setIsChecked(false);
  };

  return (
    <div className="bg-gray-50/50 border border-gray-200 rounded-xl p-8 my-12">
      <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Check Your Understanding</h3>
      <p className="text-[15px] text-gray-700 mb-6">{data.question}</p>
      
      <div className="space-y-3 mb-6">
        {data.options.map((option) => {
          const isSelected = selectedIds.includes(option.id);
          const isCorrectAnswer = data.correctAnswerIds.includes(option.id);
          
          let buttonClass = "bg-white border-gray-200 hover:border-gray-300 text-gray-700";
          let circleClass = "border-gray-300 text-gray-500";
          
          if (isChecked) {
            if (isCorrectAnswer) {
              buttonClass = "bg-green-50 border-green-500 text-green-900";
              circleClass = "border-green-300 text-green-700"; // Light green for the letter circle
            } else if (isSelected && !isCorrectAnswer) {
              buttonClass = "bg-red-50 border-red-500 text-red-900";
              circleClass = "border-red-500 text-red-500 bg-red-50"; 
            } else {
              buttonClass = "bg-white border-gray-200 text-gray-400 opacity-60";
              circleClass = "border-gray-200 text-gray-400";
            }
          } else if (isSelected) {
            buttonClass = "bg-blue-50/30 border-blue-500 text-gray-900 shadow-[0_0_0_1px_rgba(59,130,246,1)]";
            circleClass = "border-blue-500 text-blue-600";
          }

          return (
            <button
              key={option.id}
              onClick={() => toggleSelection(option.id)}
              className={`w-full text-left px-5 py-4 rounded-lg border text-[14px] flex items-center justify-between transition-all ${buttonClass} ${isChecked ? "cursor-default" : "cursor-pointer"}`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 text-[11px] font-medium transition-colors ${circleClass}`}>
                  {option.id}
                </div>
                <span>{option.text}</span>
              </div>
              
              {isChecked && isCorrectAnswer && (
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0 ml-4">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {!isChecked ? (
        <button
          onClick={() => setIsChecked(true)}
          disabled={selectedIds.length === 0}
          className={`px-4 py-2 rounded-md text-[13px] font-medium transition-colors ${
            selectedIds.length > 0
              ? "bg-[#EAECEF] hover:bg-[#DDE0E4] text-gray-800"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          Check Answer
        </button>
      ) : (
        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
          <div className={`p-4 rounded-md border text-[14px] font-medium ${
            isFullyCorrect 
              ? "bg-green-50 border-green-200 text-green-800" 
              : "bg-orange-50 border-orange-200 text-orange-800"
          }`}>
            {isFullyCorrect 
              ? "Correct! Great job." 
              : "Not quite - see the correct answer above"}
          </div>

          {data.explanation && (
            <div className="mt-6">
              <button 
                onClick={() => setShowExplanation(!showExplanation)}
                className="flex items-center gap-1 text-[13px] text-gray-500 hover:text-gray-700 transition-colors"
              >
                {showExplanation ? 'Hide explanation' : 'Show explanation'}
                {showExplanation ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              {showExplanation && (
                <div className="mt-4 p-5 bg-white border border-gray-200 rounded-lg text-[14px] text-gray-700 leading-relaxed shadow-sm">
                  {data.explanation}
                </div>
              )}
            </div>
          )}

          <div className="mt-8">
            <button
              onClick={handleTryAgain}
              className="px-4 py-2 rounded-md text-[13px] font-medium bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 transition-colors shadow-sm"
            >
              Try Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
