import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Answer = 'yes' | 'no';

type Question = {
  id: number;
  text: string;
  trait: 'E' | 'N' | 'L';
  yesIsPositive: boolean;
};

const questions: Question[] = [
  { id: 1, text: 'Вы часто бываете в центре внимания?', trait: 'E', yesIsPositive: true },
  { id: 2, text: 'Вы предпочитаете уединение вечеринкам?', trait: 'E', yesIsPositive: false },
  { id: 3, text: 'Вы легко идёте на контакт с незнакомыми людьми?', trait: 'E', yesIsPositive: true },
  { id: 4, text: 'Вы редко чувствуете себя бодро и энергично?', trait: 'E', yesIsPositive: false },

  { id: 5, text: 'Вы часто испытываете тревогу без причины?', trait: 'N', yesIsPositive: true },
  { id: 6, text: 'Вы легко обижаетесь на критику?', trait: 'N', yesIsPositive: true },
  { id: 7, text: 'Вы уверены в себе и своих решениях?', trait: 'N', yesIsPositive: false },
  { id: 8, text: 'Вы часто испытываете стресс даже по мелочам?', trait: 'N', yesIsPositive: true },

  { id: 9, text: 'Вы никогда не лгали в жизни?', trait: 'L', yesIsPositive: true },
  { id: 10, text: 'Вы всегда соблюдаете правила, даже мелкие?', trait: 'L', yesIsPositive: true },
  { id: 11, text: 'Вы никогда не завидовали?', trait: 'L', yesIsPositive: true },
  { id: 12, text: 'Вы абсолютно терпимы ко всем людям?', trait: 'L', yesIsPositive: true },
];

export default function EysenckTestPage() {
  const [answers, setAnswers] = useState<{ [key: number]: Answer }>({});
  const navigate = useNavigate();

  const handleAnswer = (questionId: number, answer: Answer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const calculateScores = () => {
    let E = 0, N = 0, L = 0;

    questions.forEach((q) => {
      const userAnswer = answers[q.id];
      if (!userAnswer) return;

      const positive = (userAnswer === 'yes') === q.yesIsPositive;

      if (q.trait === 'E' && positive) E++;
      if (q.trait === 'N' && positive) N++;
      if (q.trait === 'L' && positive) L++;
    });

    navigate(`/tests/personality/eysenck/result?e=${E}&n=${N}&l=${L}`);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Тест Айзенка (EPI)</h1>
      <p className="mb-6 text-neutral-600">Ответь на вопросы «Да» или «Нет», чтобы узнать свой уровень экстраверсии, нейротизма и искренности.</p>

      {questions.map((q) => (
        <div key={q.id} className="mb-6">
          <p className="mb-2 font-semibold">{q.id}. {q.text}</p>
          <div className="flex gap-4">
            <button
              onClick={() => handleAnswer(q.id, 'yes')}
              className={`px-4 py-2 rounded border ${answers[q.id] === 'yes' ? 'bg-blue-500 text-white' : 'bg-white'}`}
            >
              Да
            </button>
            <button
              onClick={() => handleAnswer(q.id, 'no')}
              className={`px-4 py-2 rounded border ${answers[q.id] === 'no' ? 'bg-blue-500 text-white' : 'bg-white'}`}
            >
              Нет
            </button>
          </div>
        </div>
      ))}

      <button
        disabled={Object.keys(answers).length < questions.length}
        onClick={calculateScores}
        className="mt-8 px-6 py-3 bg-green-600 text-white rounded disabled:opacity-50"
      >
        Показать результат
      </button>
    </div>
  );
}
