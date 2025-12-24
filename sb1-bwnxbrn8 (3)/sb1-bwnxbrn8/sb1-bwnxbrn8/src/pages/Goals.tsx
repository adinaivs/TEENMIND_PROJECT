import React, { useState, useEffect } from 'react';
import { Target, Plus, CheckCircle2, X, Award, Calendar, Trash2, Edit } from 'lucide-react';
import { db, auth } from '../firebase';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth'; // ✅ ДОБАВИЛ

type Goal = {
  id: string;
  userId: string;
  title: string;
  description?: string;
  createdAt: Date;
  daysCompleted: number[];
  totalDays: number;
  streak: number;
  category: 'wellness' | 'productivity' | 'social' | 'personal';
};

export const Goals: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [newGoal, setNewGoal] = useState({ title: '', description: '', category: 'wellness' });
  const [uid, setUid] = useState<string | null>(null); // ✅ UID теперь в стейте

  // ✅ Следим за изменением авторизации
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUid(user.uid);
      } else {
        setUid(null);
        setGoals([]); // ✅ очищаем цели при выходе
      }
    });

    return () => unsubscribe();
  }, []);

  // ✅ Загружаем цели, когда есть UID
  useEffect(() => {
    if (!uid) return;

    const fetchGoals = async () => {
      try {
        const q = query(collection(db, 'goals'), where('userId', '==', uid));
        const snapshot = await getDocs(q);

        const data: Goal[] = snapshot.docs.map(doc => {
          const d = doc.data();
          return {
            id: doc.id,
            userId: d.userId,
            title: d.title,
            description: d.description,
            createdAt: d.createdAt?.toDate ? d.createdAt.toDate() : new Date(),
            daysCompleted: d.daysCompleted || [],
            totalDays: d.totalDays || 7,
            streak: d.streak || 0,
            category: d.category,
          } as Goal;
        });

        setGoals(data);
      } catch (error) {
        console.error('Ошибка при загрузке целей:', error);
      }
    };

    fetchGoals();
  }, [uid]); // ✅ перезагрузка целей при изменении UID

  // --- Добавление новой цели ---
  const handleAddGoal = async () => {
    if (!uid || newGoal.title.trim() === '') return;

    try {
      const goal: Omit<Goal, 'id'> = {
        userId: uid,
        title: newGoal.title,
        description: newGoal.description || undefined,
        createdAt: new Date(),
        daysCompleted: [],
        totalDays: 7,
        streak: 0,
        category: newGoal.category as Goal['category'],
      };

      const docRef = await addDoc(collection(db, 'goals'), goal);
      setGoals([...goals, { ...goal, id: docRef.id }]);
      setNewGoal({ title: '', description: '', category: 'wellness' });
      setShowAddModal(false);
    } catch (error) {
      console.error('Не удалось сохранить цель:', error);
      alert('Не удалось сохранить цель');
    }
  };


  const toggleDayCompletion = (goalId: string, day: number) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const daysCompleted = goal.daysCompleted.includes(day)
          ? goal.daysCompleted.filter(d => d !== day)
          : [...goal.daysCompleted, day];

        // Стрик
        let streak = 0;
        const today = new Date().getDay();
        for (let i = 0; i <= today; i++) {
          if (daysCompleted.includes(i)) streak++;
          else streak = 0;
        }

        return { ...goal, daysCompleted, streak };
      }
      return goal;
    }));
  };

  const deleteGoal = (goalId: string) => setGoals(goals.filter(g => g.id !== goalId));

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'wellness': return 'Здоровье';
      case 'productivity': return 'Продуктивность';
      case 'social': return 'Социальные';
      case 'personal': return 'Личные';
      default: return category;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'wellness': return 'bg-green-100 text-green-800';
      case 'productivity': return 'bg-blue-100 text-blue-800';
      case 'social': return 'bg-purple-100 text-purple-800';
      case 'personal': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const weekdays = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];

  return (
    <div className="pt-20 pb-10 px-4 md:px-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2 text-center">Цели и челленджи</h1>
      <p className="text-neutral-600 text-center mb-8">
        Ставь цели, отслеживай прогресс и формируй полезные привычки
      </p>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="card p-6 flex items-center">
          <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center mr-4">
            <Target className="text-primary" size={24} />
          </div>
          <div>
            <p className="text-neutral-500 text-sm">Активные цели</p>
            <p className="text-2xl font-bold">{goals.length}</p>
          </div>
        </div>

        <div className="card p-6 flex items-center">
          <div className="w-12 h-12 bg-success/30 rounded-full flex items-center justify-center mr-4">
            <CheckCircle2 className="text-success" size={24} />
          </div>
          <div>
            <p className="text-neutral-500 text-sm">Выполнено сегодня</p>
            <p className="text-2xl font-bold">
              {goals.filter(goal => {
                const today = new Date().getDay() || 7;
                return goal.daysCompleted.includes(today);
              }).length}/{goals.length}
            </p>
          </div>
        </div>

        <div className="card p-6 flex items-center">
          <div className="w-12 h-12 bg-accent-light rounded-full flex items-center justify-center mr-4">
            <Award className="text-accent" size={24} />
          </div>
          <div>
            <p className="text-neutral-500 text-sm">Лучший результат</p>
            <p className="text-2xl font-bold">{Math.max(...goals.map(g => g.streak),0)} дней</p>
          </div>
        </div>
      </div>

      {/* Добавить цель */}
      <div className="flex justify-end mb-6">
        <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
          <Plus size={20} className="mr-2" /> Добавить цель
        </button>
      </div>

      {/* Список целей */}
      <div className="space-y-6">
        {goals.length === 0 ? (
          <div className="text-center py-12 bg-neutral-50 rounded-2xl">
            <Target className="mx-auto text-neutral-400 mb-3" size={40} />
            <h3 className="text-xl font-medium text-neutral-700 mb-2">У тебя пока нет целей</h3>
            <p className="text-neutral-500 mb-6">
              Создай свою первую цель, чтобы начать отслеживать прогресс
            </p>
            <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
              <Plus size={20} className="mr-2" /> Добавить цель
            </button>
          </div>
        ) : (
          goals.map(goal => (
            <div key={goal.id} className="card overflow-visible">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center mb-2">
                      <h3 className="text-xl font-semibold mr-3">{goal.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(goal.category)}`}>
                        {getCategoryLabel(goal.category)}
                      </span>
                    </div>
                    {goal.description && <p className="text-neutral-600 mb-3">{goal.description}</p>}
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-1" />
                      <span>Начато {goal.createdAt.toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button className="p-2 text-neutral-500 hover:text-primary rounded-full hover:bg-neutral-100">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => deleteGoal(goal.id)} className="p-2 text-neutral-500 hover:text-error rounded-full hover:bg-neutral-100">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center space-x-1 mt-6">
                  {weekdays.map((day, index) => {
                    const dayNumber = index + 1;
                    const isCompleted = goal.daysCompleted.includes(dayNumber);
                    const isToday = (new Date().getDay() || 7) === dayNumber;

                    return (
                      <div key={dayNumber} className="flex-1">
                        <div className="text-center mb-2 text-sm font-medium text-neutral-500">{day}</div>
                        <button
                          onClick={() => toggleDayCompletion(goal.id, dayNumber)}
                          className={`w-full aspect-square rounded-full flex items-center justify-center transition-all ${
                            isCompleted
                              ? 'bg-success text-white'
                              : isToday
                              ? 'bg-neutral-100 border-2 border-primary text-primary'
                              : 'bg-neutral-100 text-neutral-400 hover:bg-neutral-200'
                          }`}
                        >
                          {isCompleted ? <CheckCircle2 size={24} /> : <div className="w-6 h-6 rounded-full border-2 border-current" />}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex justify-between items-center">
                  <div className="flex items-center">
                    <Award className={`mr-1 ${goal.streak > 0 ? 'text-accent' : 'text-neutral-400'}`} size={20} />
                    <span className={`${goal.streak > 0 ? 'font-medium' : 'text-neutral-500'}`}>
                      {goal.streak} {goal.streak === 1 ? 'день' : 'дней'} подряд
                    </span>
                  </div>

                  <div>
                    <span className="text-neutral-500">
                      Выполнено: {goal.daysCompleted.length}/{goal.totalDays}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Модалка добавления цели */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full animate-fade-in">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Новая цель</h3>
              <button onClick={() => setShowAddModal(false)} className="text-neutral-500 hover:text-neutral-700">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={e => { e.preventDefault(); handleAddGoal(); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Название цели*</label>
                <input
                  type="text"
                  className="input w-full"
                  placeholder="Например: Ложиться спать до 22:00"
                  value={newGoal.title}
                  onChange={e => setNewGoal({ ...newGoal, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Описание (необязательно)</label>
                <textarea
                  className="input w-full"
                  rows={3}
                  placeholder="Почему эта цель важна для тебя?"
                  value={newGoal.description}
                  onChange={e => setNewGoal({ ...newGoal, description: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Категория</label>
                <select
                  className="input w-full"
                  value={newGoal.category}
                  onChange={e => setNewGoal({ ...newGoal, category: e.target.value })}
                >
                  <option value="wellness">Здоровье</option>
                  <option value="productivity">Продуктивность</option>
                  <option value="social">Социальные</option>
                  <option value="personal">Личные</option>
                </select>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn bg-neutral-100 text-neutral-700 hover:bg-neutral-200">
                  Отмена
                </button>
                <button type="submit" className="btn btn-primary" disabled={newGoal.title.trim() === ''}>
                  Создать цель
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
