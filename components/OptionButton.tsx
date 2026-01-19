import React from "react";

interface OptionButtonProps {
  option: string;
  index: number;
  selectedAnswer: number | null;
  correctAnswer: number;
  isRevealed: boolean;
  onSelect: () => void;
}

export function OptionButton({
  option,
  index,
  selectedAnswer,
  correctAnswer,
  isRevealed,
  onSelect,
}: OptionButtonProps) {
  const isSelected = selectedAnswer === index;
  const isCorrect = index === correctAnswer;

  const getButtonStyle = () => {
    if (!isRevealed) {
      return isSelected
        ? "bg-blue-600 text-white border-blue-600"
        : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700";
    }

    // 答案揭晓后
    if (isCorrect) {
      return "bg-green-500 text-white border-green-500";
    }
    if (isSelected && !isCorrect) {
      return "bg-red-500 text-white border-red-500";
    }
    return "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-500 border-gray-300 dark:border-gray-600";
  };

  return (
    <button
      onClick={onSelect}
      disabled={isRevealed}
      className={`
        w-full p-4 text-left rounded-lg border-2 transition-all duration-200
        ${getButtonStyle()}
        ${!isRevealed ? "cursor-pointer" : "cursor-default"}
      `}
    >
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-semibold">
          {String.fromCharCode(65 + index)}
        </span>
        <span className="flex-1">{option}</span>
        {isRevealed && isCorrect && (
          <span className="text-white">✓</span>
        )}
        {isRevealed && isSelected && !isCorrect && (
          <span className="text-white">✗</span>
        )}
      </div>
    </button>
  );
}
