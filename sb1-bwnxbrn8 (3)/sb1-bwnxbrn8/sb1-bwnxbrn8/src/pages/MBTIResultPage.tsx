import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Lottie from 'lottie-react';
import animationData from '../animations/brain.json';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const mbtiDescriptions: { [key: string]: string } = {
  INTP: "Аналитик. Интроверт, логик, любит исследовать и анализировать.",
  INFP: "Идеалист. Эмпат, мечтатель, стремится к гармонии и смыслам.",
  ENFP: "Энтузиаст. Креативный, вдохновляющий, жаждет свободы и самовыражения.",
  INFJ: "Советник. Глубокий, заботливый, стратегически мыслящий.",
  ISTJ: "Логист. Ответственный, надёжный, придерживается правил.",
  ESTJ: "Управленец. Рациональный лидер, любит порядок и чёткие структуры.",
  // Добавь другие типы при необходимости
};

export default function MBTIResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const type = new URLSearchParams(location.search).get('type');

  useEffect(() => {
    const auth = getAuth();
    const db = getFirestore();
    const user = auth.currentUser;

    if (user && type) {
      const resultsRef = collection(db, 'users', user.uid, 'results');
      addDoc(resultsRef, {
        type: 'mbti',
        data: type,
        createdAt: serverTimestamp(),
      });
    }
  }, [type]);

  if (!type || typeof type !== 'string') {
    return (
      <div className="p-6 text-center">
        <p>Ошибка: результат не найден. Вернись к тесту.</p>
        <button onClick={() => navigate('/tests/personality/mbti')} className="btn mt-4">
          Назад к тесту
        </button>
      </div>
    );
  }

  const description = mbtiDescriptions[type] || 'Описание пока не добавлено.';

  return (
    <div className="flex flex-col items-center justify-center text-center px-4 py-10">
      <div className="w-72 h-72 mb-6">
        <Lottie animationData={animationData} loop={true} />
      </div>

      <h1 className="text-4xl font-bold mb-4">Твой тип личности: {type}</h1>
      <p className="max-w-2xl text-neutral-700 text-lg mb-6">{description}</p>

      <div className="flex gap-4">
        <button
          onClick={() => navigate('/tests/personality')}
          className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark"
        >
          Пройти другие тесты
        </button>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-neutral-100 text-neutral-800 rounded-xl hover:bg-neutral-200"
        >
          На главную
        </button>
      </div>
    </div>
  );
}
