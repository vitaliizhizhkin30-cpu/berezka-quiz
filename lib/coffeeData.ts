export type CoffeeType = 'espresso' | 'latte' | 'cappuccino' | 'americano';

export interface Answer {
  text: string;
  emoji: string;
  scores: Partial<Record<CoffeeType, number>>;
}

export interface Question {
  id: number;
  text: string;
  answers: Answer[];
}

export interface CoffeeResult {
  id: CoffeeType;
  name: string;
  emoji: string;
  color: string;
  bgColor: string;
  textColor: string;
  description: string;
  trait: string;
}

export const questions: Question[] = [
  {
    id: 1,
    text: 'Твой идеальный день — это...?',
    answers: [
      { text: 'Полный событий и новых вызовов', emoji: '🚀', scores: { espresso: 10 } },
      { text: 'Спокойный, с людьми, которых ты любишь', emoji: '😌', scores: { latte: 10 } },
      { text: 'Хорошо спланированный и продуктивный', emoji: '🎯', scores: { cappuccino: 10 } },
      { text: 'Простой, когда всё идёт по плану', emoji: '✅', scores: { americano: 10 } },
    ],
  },
  {
    id: 2,
    text: 'Как ты справляешься со стрессом?',
    answers: [
      { text: 'Спешу и действую быстро', emoji: '💨', scores: { espresso: 10 } },
      { text: 'Ищу поддержку у близких', emoji: '🫂', scores: { latte: 10 } },
      { text: 'Анализирую и ищу решение', emoji: '🧠', scores: { cappuccino: 10 } },
      { text: 'Остаюсь спокойным и хладнокровным', emoji: '💪', scores: { americano: 10 } },
    ],
  },
  {
    id: 3,
    text: 'В группе друзей ты обычно...?',
    answers: [
      { text: 'Инициатор, развлекаю всех', emoji: '🔥', scores: { espresso: 10 } },
      { text: 'Слушаю и поддерживаю каждого', emoji: '💕', scores: { latte: 10 } },
      { text: 'Организую события и разговоры', emoji: '🎬', scores: { cappuccino: 10 } },
      { text: 'Просто наслаждаюсь компанией', emoji: '👥', scores: { americano: 10 } },
    ],
  },
  {
    id: 4,
    text: 'Какая работа тебе нравится больше?',
    answers: [
      { text: 'Динамичная, с постоянными изменениями', emoji: '🏃', scores: { espresso: 10 } },
      { text: 'Связанная с людьми и помощью', emoji: '🤝', scores: { latte: 10 } },
      { text: 'Требующая стратегии и планирования', emoji: '📊', scores: { cappuccino: 10 } },
      { text: 'Практичная, видишь конкретный результат', emoji: '🔧', scores: { americano: 10 } },
    ],
  },
  {
    id: 5,
    text: 'Твой стиль учёбы и развития...?',
    answers: [
      { text: 'Быстрые курсы, сразу в дело', emoji: '⚡', scores: { espresso: 10 } },
      { text: 'Подробные объяснения, много примеров', emoji: '📚', scores: { latte: 10 } },
      { text: 'Структурированные программы, глубокое изучение', emoji: '🎓', scores: { cappuccino: 10 } },
      { text: 'Обучение на практике, делая проекты', emoji: '🛠️', scores: { americano: 10 } },
    ],
  },
  {
    id: 6,
    text: 'В отношениях с людьми ты...?',
    answers: [
      { text: 'Яркий, заражаешь энтузиазмом', emoji: '💫', scores: { espresso: 10 } },
      { text: 'Нежный, создаёшь безопасность', emoji: '🌸', scores: { latte: 10 } },
      { text: 'Честный, ценишь взаимопонимание', emoji: '⚖️', scores: { cappuccino: 10 } },
      { text: 'Верный и надёжный', emoji: '🤐', scores: { americano: 10 } },
    ],
  },
  {
    id: 7,
    text: 'Если бы ты был напитком, то...?',
    answers: [
      { text: 'Быстро дающим энергию', emoji: '⚡', scores: { espresso: 10 } },
      { text: 'Согревающим и приятным', emoji: '🍶', scores: { latte: 10 } },
      { text: 'Красивым и сбалансированным', emoji: '🎨', scores: { cappuccino: 10 } },
      { text: 'Практичным и надёжным', emoji: '🚗', scores: { americano: 10 } },
    ],
  },
];

export const coffeeResults: Record<CoffeeType, CoffeeResult> = {
  espresso: {
    id: 'espresso',
    name: 'Эспрессо',
    emoji: '☕',
    color: '#1a1a1a',
    bgColor: 'bg-gray-900',
    textColor: 'text-white',
    trait: 'Быстрый · Энергичный · Целеустремлённый',
    description:
      'Ты как эспрессо — коротко, резко, мощно. Ты не теряешь время на лишние слова и действия. Энергия твоя неистощима. Люди видят в тебе источник вдохновения и мотивации.',
  },
  latte: {
    id: 'latte',
    name: 'Латте',
    emoji: '🤍',
    color: '#d4a574',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-900',
    trait: 'Мягкий · Дружелюбный · Заботливый',
    description:
      'Ты как латте — мягкий и согревающий. Твоя сила в способности слушать, понимать и поддерживать. Ты создаёшь место, куда хочет вернуться каждый. В твоём присутствии люди расслабляются.',
  },
  cappuccino: {
    id: 'cappuccino',
    name: 'Капучино',
    emoji: '☁️',
    color: '#8b6f47',
    bgColor: 'bg-amber-800',
    textColor: 'text-white',
    trait: 'Уверенный · Внимательный · Стратег',
    description:
      'Ты как капучино — идеальный баланс. Ты видишь детали, которые другие упускают. Твоя уверенность спокойная и глубокая. Ты умеешь воплощать идеи в жизнь благодаря внимательности и стратегическому мышлению.',
  },
  americano: {
    id: 'americano',
    name: 'Американо',
    emoji: '🔌',
    color: '#6f4e37',
    bgColor: 'bg-stone-700',
    textColor: 'text-white',
    trait: 'Практичный · Честный · Надёжный',
    description:
      'Ты как американо — никаких излишеств, только суть. Ты ценишь простоту и эффективность. На тебя можно положиться, ты говоришь то, что думаешь, и делаешь то, что говоришь. Ты — скала, на которой строят здания.',
  },
};
