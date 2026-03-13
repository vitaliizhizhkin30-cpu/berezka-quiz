import { CoffeeResult } from '@/lib/coffeeData';

interface QuizResultProps {
  result: CoffeeResult;
  onRestart: () => void;
}

export default function QuizResult({ result, onRestart }: QuizResultProps) {
  return (
    <div className="w-full max-w-xl mx-auto text-center">
      {/* Заголовок */}
      <p className="text-stone-500 text-sm uppercase tracking-widest mb-4">
        Твоя кофейная личность
      </p>

      {/* Карточка результата */}
      <div
        className={`${result.bgColor} ${result.textColor} rounded-3xl p-10 mb-6 shadow-xl`}
      >
        <div className="text-8xl mb-4">{result.emoji}</div>
        <h2 className="text-5xl font-bold mb-2">{result.name}</h2>
        <p className="text-sm opacity-75 mb-6">{result.trait}</p>
        <p className="text-lg leading-relaxed opacity-90">
          {result.description}
        </p>
      </div>

      {/* Кнопки */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={onRestart}
          className="px-8 py-3 bg-amber-700 text-white rounded-xl font-semibold
                     hover:bg-amber-800 transition-colors duration-200 shadow-md"
        >
          Пройти ещё раз
        </button>
        <button
          onClick={() => {
            const text = `Я — ${result.name} ${result.emoji}! ${result.trait}. Узнай свою кофейную личность в кофейне «Берёзка»!`;
            if (navigator.share) {
              navigator.share({ text });
            } else {
              navigator.clipboard.writeText(text);
              alert('Скопировано в буфер обмена!');
            }
          }}
          className="px-8 py-3 bg-stone-200 text-stone-700 rounded-xl font-semibold
                     hover:bg-stone-300 transition-colors duration-200"
        >
          Поделиться 📤
        </button>
      </div>
    </div>
  );
}
