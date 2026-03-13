'use client';

import { useState } from 'react';
import { questions, coffeeResults, CoffeeType } from '@/lib/coffeeData';
import QuizQuestion from '@/components/QuizQuestion';
import QuizResult from '@/components/QuizResult';

type Screen = 'start' | 'quiz' | 'result';

export default function Home() {
  const [screen, setScreen] = useState<Screen>('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<CoffeeType, number>>({
    espresso: 0,
    latte: 0,
    cappuccino: 0,
    americano: 0,
  });

  const handleAnswer = (answerScores: Partial<Record<string, number>>) => {
    const newScores = { ...scores };
    for (const [type, score] of Object.entries(answerScores)) {
      newScores[type as CoffeeType] = (newScores[type as CoffeeType] || 0) + (score || 0);
    }
    setScores(newScores);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen('result');
    }
  };

  const getResult = (): CoffeeType => {
    return (Object.entries(scores) as [CoffeeType, number][]).reduce(
      (max, [type, score]) => (score > scores[max] ? type : max),
      'espresso' as CoffeeType
    );
  };

  const handleRestart = () => {
    setScreen('start');
    setCurrentQuestion(0);
    setScores({ espresso: 0, latte: 0, cappuccino: 0, americano: 0 });
  };

  return (
    <main className="min-h-screen bg-stone-50 flex flex-col items-center justify-center p-6">
      <div className="text-center mb-8">
        <p className="text-amber-700 font-medium tracking-wide text-sm">☕ Кофейня «Берёзка»</p>
      </div>

      {screen === 'start' && (
        <div className="text-center max-w-md">
          <div className="text-7xl mb-6">☕</div>
          <h1 className="text-4xl font-bold text-stone-800 mb-4">
            Какая ты кофейная личность?
          </h1>
          <p className="text-stone-500 text-lg mb-8 leading-relaxed">
            7 вопросов — и ты узнаешь, какой напиток отражает твой характер.
          </p>
          <button
            onClick={() => setScreen('quiz')}
            className="px-10 py-4 bg-amber-700 text-white text-lg font-semibold
                       rounded-2xl hover:bg-amber-800 transition-colors duration-200
                       shadow-lg hover:shadow-xl"
          >
            Начать квиз →
          </button>
          <p className="text-stone-400 text-sm mt-4">Займёт около 2 минут</p>
        </div>
      )}

      {screen === 'quiz' && (
        <QuizQuestion
          question={questions[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}

      {screen === 'result' && (
        <QuizResult
          result={coffeeResults[getResult()]}
          onRestart={handleRestart}
        />
      )}
    </main>
  );
}
