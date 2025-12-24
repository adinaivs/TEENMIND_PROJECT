import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const traits = [
  { key: 'o', label: 'Открытость', description: 'Любовь к новому, креативность, воображение.' },
  { key: 'c', label: 'Добросовестность', description: 'Организованность, дисциплина, надёжность.' },
  { key: 'e', label: 'Экстраверсия', description: 'Общительность, энергичность, уверенность.' },
  { key: 'a', label: 'Дружелюбие', description: 'Доброжелательность, забота, умение слушать.' },
  { key: 'n', label: 'Нейротизм', description: 'Чувствительность к стрессу и нестабильность эмоций.' },
];

const getTraitLevel = (score: number) => {
  if (score >= 9) return 'Очень высокая';
  if (score >= 7) return 'Высокая';
  if (score >= 5) return 'Средняя';
  if (score >= 3) return 'Низкая';
  return 'Очень низкая';
};

export default function BigFiveResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);

  const scores = {
    o: parseInt(searchParams.get('o') || '0'),
    c: parseInt(searchParams.get('c') || '0'),
    e: parseInt(searchParams.get('e') || '0'),
    a: parseInt(searchParams.get('a') || '0'),
    n: parseInt(searchParams.get('n') || '0'),
  };

  useEffect(() => {
    const auth = getAuth();
    const db = getFirestore();
    const user = auth.currentUser;

    if (user) {
      const resultsRef = collection(db, 'users', user.uid, 'results');
      addDoc(resultsRef, {
        type: 'bigfive',
        data: scores,
        createdAt: serverTimestamp(),
      });
    }
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Результаты Big Five</h1>

      <div className="space-y-6">
        {traits.map((trait) => {
          const score = scores[trait.key as keyof typeof scores];
          const level = getTraitLevel(score);
          return (
            <div key={trait.key} className="bg-white p-5 rounded-xl shadow-md">
              <h2 className="text-xl font-semibold">{trait.label}: {level} ({score}/10)</h2>
              <p className="text-neutral-700 mt-2">{trait.description}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex justify-center gap-4">
        <button
          onClick={() => navigate('/tests/personality')}
          className="px-6 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark"
        >
          Пройти другие тесты
        </button>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-neutral-100 text-neutral-800 rounded-xl hover:bg-neutral-200"
        >
          На главную
        </button>
      </div>
    </div>
  );
}
