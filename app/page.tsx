"use client";

import { useState, useEffect } from "react";
import { Question, QuizResult } from "@/types/question";
import { QuestionCard } from "@/components/QuestionCard";
import { ResultSummary } from "@/components/ResultSummary";
import { loadQuestions, getRandomQuestions } from "@/lib/utils";

const QUESTIONS_PER_QUIZ = 5;

export default function Home() {
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 加载题目并随机选择5道
  useEffect(() => {
    async function initQuiz() {
      try {
        const questions = await loadQuestions();
        setAllQuestions(questions);

        const selected = getRandomQuestions(questions, QUESTIONS_PER_QUIZ);
        setQuizQuestions(selected);
        setUserAnswers(new Array(selected.length).fill(null));
      } catch (error) {
        console.error("Failed to load questions:", error);
      } finally {
        setIsLoading(false);
      }
    }
    initQuiz();
  }, []);

  const handleAnswer = (answer: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex === quizQuestions.length - 1) {
      // 最后一题，显示结果
      setIsFinished(true);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleRestart = () => {
    const selected = getRandomQuestions(allQuestions, QUESTIONS_PER_QUIZ);
    setQuizQuestions(selected);
    setCurrentIndex(0);
    setUserAnswers(new Array(selected.length).fill(null));
    setIsFinished(false);
  };

  // 计算结果
  const getResult = (): QuizResult => {
    const correctAnswers = userAnswers.reduce(
      (count, answer, index) =>
        answer === quizQuestions[index].answer ? count + 1 : count,
      0
    );
    const score = Math.round((correctAnswers / quizQuestions.length) * 100);
    const wrongAnswers = quizQuestions.filter((q, i) => userAnswers[i] !== q.answer);

    return {
      totalQuestions: quizQuestions.length,
      correctAnswers,
      score,
      wrongAnswers,
    };
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">加载题目中...</p>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const result = getResult();
    return (
      <main className="min-h-screen py-12 px-4">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            健身知识问答
          </h1>
          <p className="text-gray-600 dark:text-gray-400">测试结果</p>
        </div>
        <ResultSummary
          score={result.score}
          totalQuestions={result.totalQuestions}
          correctCount={result.correctAnswers}
          wrongAnswers={result.wrongAnswers}
          onRestart={handleRestart}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          健身知识问答
        </h1>
        <p className="text-gray-600 dark:text-gray-400">营养学基础知识测试</p>
      </div>

      {quizQuestions.length > 0 && (
        <QuestionCard
          question={quizQuestions[currentIndex]}
          currentIndex={currentIndex}
          totalQuestions={quizQuestions.length}
          onNext={handleNext}
          onAnswer={handleAnswer}
        />
      )}
    </main>
  );
}
