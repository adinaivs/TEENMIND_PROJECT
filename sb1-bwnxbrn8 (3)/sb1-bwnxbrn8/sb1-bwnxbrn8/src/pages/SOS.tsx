import React, { useState } from 'react';
import { Phone, MessageSquare, Heart, Settings as Lungs, ChevronLeft, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SOS: React.FC = () => {
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [countdown, setCountdown] = useState(4);
  
  // Breathing exercise logic
  const startBreathingExercise = () => {
    setBreathingActive(true);
    setBreathingPhase('inhale');
    setCountdown(4);
    
    const breathingCycle = () => {
      // Inhale for 4 seconds
      setBreathingPhase('inhale');
      setCountdown(4);
      
      const inhaleTimer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(inhaleTimer);
            // Hold for 4 seconds
            setBreathingPhase('hold');
            setCountdown(4);
            
            const holdTimer = setInterval(() => {
              setCountdown(prev => {
                if (prev <= 1) {
                  clearInterval(holdTimer);
                  // Exhale for 6 seconds
                  setBreathingPhase('exhale');
                  setCountdown(6);
                  
                  const exhaleTimer = setInterval(() => {
                    setCountdown(prev => {
                      if (prev <= 1) {
                        clearInterval(exhaleTimer);
                        // Start cycle again
                        breathingCycle();
                      }
                      return prev - 1;
                    });
                  }, 1000);
                }
                return prev - 1;
              });
            }, 1000);
          }
          return prev - 1;
        });
      }, 1000);
    };
    
    breathingCycle();
  };
  
  const stopBreathingExercise = () => {
    setBreathingActive(false);
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-accent-light/20 to-accent/10 p-4">
      <div className="max-w-lg w-full">
        <Link to="/" className="flex items-center text-neutral-600 mb-8 hover:text-primary transition-colors">
          <ChevronLeft size={20} className="mr-1" />
          <span>Вернуться на главную</span>
        </Link>
        
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-accent p-6 text-white text-center">
            <div className="flex justify-center mb-4">
              <AlertCircle size={40} />
            </div>
            <h1 className="text-2xl font-bold mb-2">Экстренная помощь</h1>
            <p className="opacity-90">
              Если ты чувствуешь, что тебе нужна срочная поддержка, 
              ты можешь воспользоваться этими ресурсами:
            </p>
          </div>
          
          <div className="p-6 space-y-6">
            {/* Crisis Hotline */}
            <div className="card p-4 border border-neutral-200 hover:border-accent transition-colors">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-accent-light rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Phone className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Позвонить на кризисную линию</h3>
                  <p className="text-neutral-600 mb-4">
                    Профессиональные консультанты доступны 24/7, чтобы выслушать и помочь тебе
                  </p>
                  <a 
                    href="tel:88002000122" 
                    className="btn btn-accent inline-flex"
                  >
                    <Phone size={18} className="mr-2" />
                   +996 703 329 681
                  </a>
                </div>
              </div>
            </div>
            
            {/* Chat with Volunteer */}
            <div className="card p-4 border border-neutral-200 hover:border-primary transition-colors">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <MessageSquare className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Связаться с волонтером</h3>
                  <p className="text-neutral-600 mb-4">
                    Обученные волонтеры готовы поговорить с тобой через чат в любое время
                  </p>
                  <Link 
                    to="/chat" 
                    className="btn btn-primary inline-flex"
                  >
                    <MessageSquare size={18} className="mr-2" />
                    Начать чат
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Breathing Exercise */}
            <div className="card p-4 border border-neutral-200 hover:border-secondary transition-colors">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-secondary-light rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Lungs className="text-secondary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Дыхательное упражнение</h3>
                  <p className="text-neutral-600 mb-4">
                    Успокойся с помощью простой дыхательной техники 4-4-6
                  </p>
                  
                  {!breathingActive ? (
                    <button 
                      onClick={startBreathingExercise}
                      className="btn bg-secondary text-white hover:bg-secondary-dark inline-flex"
                    >
                      <Lungs size={18} className="mr-2" />
                      Начать упражнение
                    </button>
                  ) : (
                    <div className="text-center">
                      <div className="relative w-24 h-24 mx-auto mb-4">
                        <div 
                          className={`absolute inset-0 rounded-full border-4 border-secondary transition-all duration-1000 ${
                            breathingPhase === 'inhale' ? 'scale-100' : 
                            breathingPhase === 'hold' ? 'scale-100 border-primary' : 
                            'scale-75 border-accent'
                          }`}
                        ></div>
                        <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold">
                          {countdown}
                        </div>
                      </div>
                      
                      <div className="text-lg font-medium mb-4">
                        {breathingPhase === 'inhale' ? 'Вдох' : 
                         breathingPhase === 'hold' ? 'Задержка' : 
                         'Выдох'}
                      </div>
                      
                      <button 
                        onClick={stopBreathingExercise}
                        className="btn bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                      >
                        Остановить
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="text-center pt-2">
              <p className="text-neutral-600 mb-4">
                Помни, что обращение за помощью — это признак силы, а не слабости.
                Ты не один, и есть люди, которые хотят помочь.
              </p>
              
              <div className="flex justify-center">
                <Heart className="text-accent animate-pulse" fill="#F87171" size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};