import { Question } from '@/lib/coffeeData';

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (scores: Partial<Record<string, number>>) => void;
}

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}: QuizQuestionProps) {
  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Прогресс */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-stone-500 mb-2">
          <span>Вопрос {questionNumber} из {totalQuestions}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-stone-200 rounded-full h-2">
          <div
            className="bg-amber-700 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Вопрос */}
      <h2 className="text-2xl font-bold text-stone-800 mb-8 text-center">
        {question.text}
      </h2>

      {/* Ответы */}
      <div className="grid grid-cols-1 gap-3">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => onAnswer(answer.scores)}
            className="flex items-center gap-4 p-4 bg-white border-2 border-stone-200 rounded-xl
                       hover:border-amber-600 hover:bg-amber-50 hover:shadow-md
                       transition-all duration-200 text-left group"
          >
            <span className="text-2xl">{answer.emoji}</span>
            <span className="text-stone-700 group-hover:text-amber-800 font-medium">
              {answer.text}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
