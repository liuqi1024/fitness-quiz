"use client";

import React, { useState } from "react";
import { Question } from "@/types/question";
import { ProgressBar } from "./ProgressBar";
import { OptionButton } from "./OptionButton";

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onNext: () => void;
  onAnswer: (answer: number) => void;
}

export function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  onNext,
  onAnswer,
}: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const handleOptionClick = (index: number) => {
    if (isRevealed) return;
    setSelectedAnswer(index);
    setIsRevealed(true);
    onAnswer(index);
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsRevealed(false);
    onNext();
  };

  const isCorrect = selectedAnswer === question.answer;

  return (
    <div className="w-full max-w-3xl mx-auto p-6">
      <ProgressBar current={currentIndex} total={totalQuestions} />

      <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        {/* 题目信息标签 */}
        <div className="flex gap-2 mb-4">
          <span className="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
            {question.category}
          </span>
          <span className="px-3 py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full">
            {question.subcategory}
          </span>
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${
            question.difficulty === "easy"
              ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
              : question.difficulty === "medium"
              ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200"
              : "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200"
          }`}>
            {question.difficulty === "easy" ? "简单" : question.difficulty === "medium" ? "中等" : "困难"}
          </span>
        </div>

        {/* 题目 */}
        <h2 className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-8">
          {question.question}
        </h2>

        {/* 选项 */}
        <div className="space-y-3 mb-8">
          {question.options.map((option, index) => (
            <OptionButton
              key={index}
              option={option}
              index={index}
              selectedAnswer={selectedAnswer}
              correctAnswer={question.answer}
              isRevealed={isRevealed}
              onSelect={() => handleOptionClick(index)}
            />
          ))}
        </div>

        {/* 答案解析 */}
        {isRevealed && (
          <div className={`p-6 rounded-lg mb-6 ${
            isCorrect
              ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
              : "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
          }`}>
            <h3 className={`font-semibold mb-2 ${
              isCorrect ? "text-green-800 dark:text-green-300" : "text-red-800 dark:text-red-300"
            }`}>
              {isCorrect ? "🎉 回答正确！" : "❌ 回答错误"}
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              <span className="font-semibold">正确答案：</span>
              {question.options[question.answer]}
            </p>
            <p className="text-gray-700 dark:text-gray-300 mt-3">
              <span className="font-semibold">解析：</span>
              {question.explanation}
            </p>
          </div>
        )}

        {/* 下一题按钮 */}
        {isRevealed && (
          <button
            onClick={handleNext}
            className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            {currentIndex === totalQuestions - 1 ? "查看结果" : "下一题 →"}
          </button>
        )}
      </div>
    </div>
  );
}
