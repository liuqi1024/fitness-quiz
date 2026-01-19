"use client";

import React from "react";
import { Question } from "@/types/question";

interface ResultSummaryProps {
  score: number;
  totalQuestions: number;
  correctCount: number;
  wrongAnswers: Question[];
  onRestart: () => void;
}

export function ResultSummary({
  score,
  totalQuestions,
  correctCount,
  wrongAnswers,
  onRestart,
}: ResultSummaryProps) {
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  const getScoreColor = () => {
    if (percentage >= 80) return "text-green-600 dark:text-green-400";
    if (percentage >= 60) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  const getScoreMessage = () => {
    if (percentage >= 80) return "🎉 太棒了！";
    if (percentage >= 60) return "👍 不错的成绩！";
    if (percentage >= 40) return "💪 继续努力！";
    return "📚 需要加强学习哦！";
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        {/* 得分卡片 */}
        <div className="text-center mb-8">
          <div className={`text-6xl font-bold mb-2 ${getScoreColor()}`}>
            {score}分
          </div>
          <p className="text-2xl text-gray-800 dark:text-gray-100 mb-2">
            {getScoreMessage()}
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            答对 {correctCount} / {totalQuestions} 题
            <span className="mx-2">|</span>
            正确率 {percentage}%
          </p>
        </div>

        {/* 错题回顾 */}
        {wrongAnswers.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
              错题回顾 ({wrongAnswers.length}题)
            </h3>
            <div className="space-y-4">
              {wrongAnswers.map((question, index) => (
                <div
                  key={question.id}
                  className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 dark:text-gray-100 mb-2">
                        {question.question}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        <span className="font-semibold">正确答案：</span>
                        {question.options[question.answer]}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-semibold">解析：</span>
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 重新开始按钮 */}
        <button
          onClick={onRestart}
          className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
        >
          重新开始
        </button>
      </div>
    </div>
  );
}
