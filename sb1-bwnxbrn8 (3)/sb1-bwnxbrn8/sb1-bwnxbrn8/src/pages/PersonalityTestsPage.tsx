import React from 'react';
import { Link } from 'react-router-dom';

const personalityTests = [
  {
    id: 'mbti',
    name: 'MBTI — Тип личности',
    description: 'Узнай свой тип личности по 4 дихотомиям (например, INFP или ESTJ).',
  },
  {
    id: 'bigfive',
    name: 'Big Five — Большая пятёрка',
    description: 'Оценка по пяти факторам: открытость, добросовестность, экстраверсия, дружелюбие, нейротизм.',
  },
  {
    id: 'eysenck',
    name: 'Тест Айзенка (EPI)',
    description: 'Измеряет экстраверсию, нейротизм и психотизм.',
  },
  {
    id: 'cattell',
    name: 'Тест Кеттелла (16PF)',
    description: 'Анализ по 16 личностным факторам.',
  }
];

const PersonalityTestsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Личностные тесты</h1>
      <p className="mb-6 text-neutral-600 max-w-2xl">
        Эти тесты помогут лучше понять особенности вашей личности, темперамента и поведения.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {personalityTests.map((test) => (
          <div key={test.id} className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">{test.name}</h2>
            <p className="text-neutral-600 mb-4">{test.description}</p>
            <Link
              to={`/tests/personality/${test.id}`}
              className="inline-block text-primary font-medium hover:underline"
            >
              Пройти →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PersonalityTestsPage;
