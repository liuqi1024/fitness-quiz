import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Question } from "@/types/question";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 从题目数组中随机抽取指定数量的题目
 * @param questions 所有题目数组
 * @param count 要抽取的数量
 * @returns 随机抽取的题目数组
 */
export function getRandomQuestions<T>(questions: T[], count: number): T[] {
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, questions.length));
}

/**
 * 加载题目数据
 * @returns 题目数组
 */
export async function loadQuestions(): Promise<Question[]> {
  const response = await fetch("/data/questions.json", {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Failed to load questions");
  }
  const data = await response.json();
  return data.questions;
}
