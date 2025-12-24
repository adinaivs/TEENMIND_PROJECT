import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, BookOpen, Target, BookMarked, ChevronDown, Heart, Shield } from 'lucide-react';
import { fetchGreeting } from '../api';
import { BrainCircuit } from 'lucide-react';


export const Home: React.FC = () => {
  const [greeting, setGreeting] = useState('');

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    fetchGreeting().then(data => {
      setGreeting(data.message);
    });
  }, []);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      {/* Hero Section */}
<section className="min-h-[90vh] flex items-center relative overflow-hidden">
  {/* Анимированный градиентный фон */}
  <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_200%] animate-gradient-x opacity-30 z-[-1]" />

  {/* Полупрозрачная текстура поверх */}
  <div className="absolute inset-0 bg-[url('/images/bg_main.png')] bg-cover bg-center opacity-10 z-[-2]" />

  <div className="container mx-auto px-4 py-16 md:py-24">
    <div className="max-w-3xl mx-auto text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight animate-fade-in">
        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          TeenMind
        </span>
        <br />
        <span>Платформа поддержки</span>
        <br />
        <span>психического здоровья</span>
      </h1>

      <p className="text-lg md:text-xl text-neutral-700 mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
        Безопасное пространство, где ты можешь выразить свои чувства,
        получить поддержку и научиться заботиться о своем психическом здоровье.
      </p>

      <section data-aos="fade-up" className="p-4">
        <h2 className="text-2xl font-bold">TeenMind — твоя поддержка</h2>
      </section>

      <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
        <Link to="/auth" className="btn btn-primary">
          Начать
        </Link>
        <button onClick={scrollToFeatures} className="btn btn-outline">
          Узнать больше
        </button>
      </div>
    </div>
  </div>
</section>


      {/* Features Section */}
      <section id="features" className="section bg-white">

        <div className="text-center mb-16">
          <h2 className="section-title">Что мы предлагаем?</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            TeenMind предоставляет разнообразные инструменты для поддержки твоего психического здоровья,
            помогая справляться с эмоциями и развивать полезные навыки.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Chat Feature */}
          <div className="card p-6 hover:translate-y-[-5px]">
            <div className="w-14 h-14 bg-primary-light rounded-2xl flex items-center justify-center mb-4">
              <MessageSquare className="text-primary" size={28} />
            </div>
            <h3 className="text-xl font-semibold mb-3">Чат-помощь</h3>
            <p className="text-neutral-600 mb-4">
              Получи поддержку от чат-бота или поговори с профессиональным психологом в реальном времени.
            </p>
            <Link to="/chat" className="text-primary font-medium hover:underline inline-flex items-center">
              Узнать больше
            </Link>
          </div>

          {/* Stories Feature */}
          <div className="card p-6 hover:translate-y-[-5px]">
            <div className="w-14 h-14 bg-secondary-light rounded-2xl flex items-center justify-center mb-4">
              <BookOpen className="text-secondary" size={28} />
            </div>
            <h3 className="text-xl font-semibold mb-3">Истории и советы</h3>
            <p className="text-neutral-600 mb-4">
              Читай истории других подростков и полезные советы от профессиональных психологов.
            </p>
            <Link to="/stories" className="text-primary font-medium hover:underline inline-flex items-center">
              Узнать больше
            </Link>
          </div>

          {/* Goals Feature */}
          <div className="card p-6 hover:translate-y-[-5px]">
            <div className="w-14 h-14 bg-accent-light rounded-2xl flex items-center justify-center mb-4">
              <Target className="text-accent" size={28} />
            </div>
            <h3 className="text-xl font-semibold mb-3">Цели и челленджи</h3>
            <p className="text-neutral-600 mb-4">
              Ставь цели, отслеживай прогресс и получай награды за достижения в заботе о себе.
            </p>
            <Link to="/goals" className="text-primary font-medium hover:underline inline-flex items-center">
              Узнать больше
            </Link>
          </div>
          {/* Tests Feature */}
<div className="card p-6 hover:translate-y-[-5px]">
  <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-4">
    <BrainCircuit className="text-purple-600" size={28} />
  </div>
  <h3 className="text-xl font-semibold mb-3">Психологические тесты</h3>
  <p className="text-neutral-600 mb-4">
    Пройди тесты, чтобы лучше понять себя: личность, эмоции, мышление, мотивацию и многое другое.
  </p>
  <Link to="/tests" className="text-primary font-medium hover:underline inline-flex items-center">
    Узнать больше
  </Link>
</div>


          {/* Diary Feature */}
          <div className="card p-6 hover:translate-y-[-5px]">
            <div className="w-14 h-14 bg-success/30 rounded-2xl flex items-center justify-center mb-4">
              <BookMarked className="text-success" size={28} />
            </div>
            <h3 className="text-xl font-semibold mb-3">Дневник настроения</h3>
            <p className="text-neutral-600 mb-4">
              Веди дневник своих эмоций, отслеживай настроение и замечай, что на него влияет.
            </p>
            <Link to="/diary" className="text-primary font-medium hover:underline inline-flex items-center">
              Узнать больше
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section bg-neutral-50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title">Наша миссия</h2>
            <p className="text-neutral-600 mb-6">
              Мы создали TeenMind, чтобы помочь подросткам заботиться о своем психическом здоровье
              в безопасной и поддерживающей среде. Мы верим, что каждый заслуживает поддержки
              и доступа к ресурсам для улучшения самочувствия.
            </p>
            <p className="text-neutral-600 mb-6">
              Наша цель — дать тебе инструменты и поддержку для развития эмоциональной устойчивости,
              уверенности и здоровых способов справляться с жизненными трудностями.
            </p>
            <div className="flex items-center text-primary">
              <Heart className="mr-2" size={20} />
              <span className="font-medium">Забота о твоем благополучии — наш главный приоритет</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 md:p-8">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Shield className="text-primary mr-2" size={20} />
              Безопасность и конфиденциальность
            </h3>
            <ul className="space-y-4">
              <li className="flex">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-light rounded-full flex items-center justify-center mr-3">
                  <span className="font-semibold text-primary">1</span>
                </div>
                <div>
                  <h4 className="font-medium">Анонимность</h4>
                  <p className="text-neutral-600">
                    Используй платформу анонимно или создай аккаунт — выбор за тобой.
                  </p>
                </div>
              </li>
              <li className="flex">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-light rounded-full flex items-center justify-center mr-3">
                  <span className="font-semibold text-primary">2</span>
                </div>
                <div>
                  <h4 className="font-medium">Защита данных</h4>
                  <p className="text-neutral-600">
                    Мы не делимся твоими данными с третьими лицами и защищаем их шифрованием.
                  </p>
                </div>
              </li>
              <li className="flex">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-light rounded-full flex items-center justify-center mr-3">
                  <span className="font-semibold text-primary">3</span>
                </div>
                <div>
                  <h4 className="font-medium">Модерация контента</h4>
                  <p className="text-neutral-600">
                    Весь контент проверяется, чтобы создать безопасную среду для всех.
                  </p>
                </div>
              </li>
              <li className="flex">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-light rounded-full flex items-center justify-center mr-3">
                  <span className="font-semibold text-primary">4</span>
                </div>
                <div>
                  <h4 className="font-medium">Экстренная помощь</h4>
                  <p className="text-neutral-600">
                    Кнопка SOS всегда доступна, если тебе нужна срочная поддержка.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-r from-primary to-secondary text-white">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Начни заботиться о своем психическом здоровье уже сегодня</h2>
          <p className="max-w-2xl mx-auto mb-8 opacity-90">
            Присоединяйся к сообществу TeenMind и получи доступ ко всем инструментам для улучшения самочувствия.
          </p>
          <Link to="/auth" className="btn bg-white text-primary hover:bg-neutral-100">
            Начать бесплатно
          </Link>
        </div>
      </section>
    </div>
  );
};