import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const questions = [
  {
    id: 1,
    question: 'Вы предпочитаете проводить время:',
    options: [
      { text: 'С людьми, в активной обстановке', value: 'E' },
      { text: 'В одиночестве или с близким кругом', value: 'I' },
    ],
  },
  {
    id: 2,
    question: 'Вы заряжаетесь энергией от:',
    options: [
      { text: 'Общения и новых знакомств', value: 'E' },
      { text: 'Тишины и уединения', value: 'I' },
    ],
  },
  {
    id: 3,
    question: 'Вы больше полагаетесь на:',
    options: [
      { text: 'Факты и реальные данные', value: 'S' },
      { text: 'Интуицию и абстрактные идеи', value: 'N' },
    ],
  },
  {
    id: 4,
    question: 'Вы предпочитаете:',
    options: [
      { text: 'Практичные и проверенные методы', value: 'S' },
      { text: 'Новые идеи и нестандартные подходы', value: 'N' },
    ],
  },
  {
    id: 5,
    question: 'В принятии решений вы больше руководствуетесь:',
    options: [
      { text: 'Логикой и объективностью', value: 'T' },
      { text: 'Чувствами и ценностями', value: 'F' },
    ],
  },
  {
    id: 6,
    question: 'Вы считаете себя скорее:',
    options: [
      { text: 'Беспристрастным и рациональным', value: 'T' },
      { text: 'Эмпатичным и заботливым', value: 'F' },
    ],
  },
  {
    id: 7,
    question: 'Вы предпочитаете:',
    options: [
      { text: 'Планировать всё заранее', value: 'J' },
      { text: 'Действовать спонтанно', value: 'P' },
    ],
  },
  {
    id: 8,
    question: 'Ваш стиль жизни больше:',
    options: [
      { text: 'Организованный и структурированный', value: 'J' },
      { text: 'Гибкий и адаптивный', value: 'P' },
    ],
  },
];

export default function MBTITest() {
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const navigate = useNavigate();

  const handleOptionSelect = (questionId: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const calculateResult = () => {
    const counts: { [key: string]: number } = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    Object.entries(answers).forEach(([, value]) => {
      counts[value] = (counts[value] || 0) + 1;
    });

    const personality =
      (counts.E >= counts.I ? 'E' : 'I') +
      (counts.S >= counts.N ? 'S' : 'N') +
      (counts.T >= counts.F ? 'T' : 'F') +
      (counts.J >= counts.P ? 'J' : 'P');

    navigate(`/tests/personality/mbti/result?type=${personality}`);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">MBTI — Тест личности</h1>

      {questions.map((q) => (
        <div key={q.id} className="mb-6">
          <p className="font-semibold">{q.id}. {q.question}</p>
          {q.options.map((opt) => (
            <button
              key={opt.value}
              className={`block w-full text-left px-4 py-2 mt-2 rounded border ${
                answers[q.id] === opt.value ? 'bg-blue-500 text-white' : 'bg-white'
              }`}
              onClick={() => handleOptionSelect(q.id, opt.value)}
            >
              {opt.text}
            </button>
          ))}
        </div>
      ))}

      <button
        onClick={calculateResult}
        className="mt-6 px-4 py-2 bg-green-600 text-white rounded"
        disabled={Object.keys(answers).length < questions.length}
      >
        Показать результат
      </button>
    </div>
  );
}
