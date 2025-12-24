import React from 'react';
import { Link } from 'react-router-dom';

const testCategories = [
  {
    id: 'personality',
    name: 'Личностные тесты',
    description: 'Характер, тип личности, темперамент — узнай, кто ты такой.',
  },
  {
    id: 'emotion',
    name: 'Эмоциональное состояние',
    description: 'Тревожность, стресс, депрессия — оцени своё настроение.',
  },
  {
    id: 'cognitive',
    name: 'Когнитивные и интеллектуальные',
    description: 'Память, логика, мышление, IQ — протестируй себя.',
  },
  {
    id: 'projective',
    name: 'Проективные тесты',
    description: 'Рисунки, пятна, ассоциации — загляни в подсознание.',
  },
  {
    id: 'social',
    name: 'Межличностные и социальные',
    description: 'Отношения с людьми, самооценка, взаимодействие в группе.',
  },
  {
    id: 'motivational',
    name: 'Мотивационные и профессиональные',
    description: 'Карьерные предпочтения, ценности, цели.',
  },
  {
    id: 'kids',
    name: 'Для подростков и детей',
    description: 'Специально адаптированные тесты для юного возраста.',
  }
];

const TestsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Психологические тесты</h1>
      <p className="mb-6 text-neutral-600 max-w-2xl">
        Выбери категорию, чтобы пройти тесты и лучше узнать себя.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testCategories.map((cat) => (
          <div key={cat.id} className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">{cat.name}</h2>
            <p className="text-neutral-600 mb-4">{cat.description}</p>
            <Link
              to={`/tests/${cat.id}`}
              className="inline-block text-primary font-medium hover:underline"
            >
              Перейти →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestsPage;
