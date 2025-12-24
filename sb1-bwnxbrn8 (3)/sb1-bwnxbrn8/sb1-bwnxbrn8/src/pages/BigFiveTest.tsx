import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Trait = 'O' | 'C' | 'E' | 'A' | 'N';

type Question = {
  id: number;
  text: string;
  trait: Trait;
};

const questions: Question[] = [
  { id: 1, text: 'Мне нравится пробовать новое и экспериментировать.', trait: 'O' },
  { id: 2, text: 'Я часто задумываюсь о глубоких смыслах.', trait: 'O' },
  { id: 3, text: 'Я аккуратен(на) и организован(а).', trait: 'C' },
  { id: 4, text: 'Я всегда довожу дела до конца.', trait: 'C' },
  { id: 5, text: 'Я легко завожу разговор первым.', trait: 'E' },
  { id: 6, text: 'Мне комфортно быть в центре внимания.', trait: 'E' },
  { id: 7, text: 'Я заботливый(ая) и доброжелательный(ая).', trait: 'A' },
  { id: 8, text: 'Я стараюсь быть внимательным к чувствам других.', trait: 'A' },
  { id: 9, text: 'Я часто испытываю тревогу и беспокойство.', trait: 'N' },
  { id: 10, text: 'Мои эмоции легко выходят из-под контроля.', trait: 'N' },
];

export default function BigFiveTest() {
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const navigate = useNavigate();

  const handleAnswer = (questionId: number, score: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const calculateResult = () => {
    const traits: { [key in Trait]: number } = { O: 0, C: 0, E: 0, A: 0, N: 0 };

    questions.forEach((q) => {
      traits[q.trait] += answers[q.id] || 0;
    });

    const query = new URLSearchParams({
      o: traits.O.toString(),
      c: traits.C.toString(),
      e: traits.E.toString(),
      a: traits.A.toString(),
      n: traits.N.toString(),
    });

    navigate(`/tests/personality/bigfive/result?${query.toString()}`);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Big Five — Тест по пяти факторам</h1>

      {questions.map((q) => (
        <div key={q.id} className="mb-6">
          <p className="mb-2 font-semibold">{q.id}. {q.text}</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((score) => (
              <button
                key={score}
                className={`px-3 py-1 rounded border ${
                  answers[q.id] === score ? 'bg-blue-500 text-white' : 'bg-white'
                }`}
                onClick={() => handleAnswer(q.id, score)}
              >
                {score}
              </button>
            ))}
          </div>
        </div>
      ))}

      <button
        disabled={Object.keys(answers).length < questions.length}
        onClick={calculateResult}
        className="mt-6 px-6 py-2 bg-green-600 text-white rounded disabled:opacity-50"
      >
        Показать результат
      </button>
    </div>
  );
}
