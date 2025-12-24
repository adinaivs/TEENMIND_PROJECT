import React, { useEffect, useState } from 'react';
import { User, Settings, LogOut, BarChart3 } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'info' | 'settings' | 'progress'>('info');
  const [userData, setUserData] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  const uid = auth.currentUser?.uid;

  useEffect(() => {
  const fetchUserData = async () => {
    if (!uid) return;
    const userRef = doc(db, 'users', uid);
    const docSnap = await getDoc(userRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      setUserData(data);
    }
  };
  fetchUserData();
}, [uid, navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/auth');
  };

  const handleSave = async () => {
    if (!uid || !userData) return;
    await updateDoc(doc(db, 'users', uid), userData);
    setIsEditing(false);
    alert('Данные сохранены');
  };

  if (!userData) return <div className="text-center pt-24">Загрузка профиля...</div>;

  return (
    <div className="pt-20 pb-10 px-4 md:px-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Мой профиль</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card overflow-hidden sticky top-24">
            <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white text-center">
              <div className="w-24 h-24 bg-white rounded-full mx-auto flex items-center justify-center mb-4">
                <User size={40} className="text-primary" />
              </div>
              <h2 className="text-xl font-semibold">{userData.name}</h2>
              <p className="opacity-90">{userData.age} лет</p>
            </div>
            <div className="p-4">
              <div className="space-y-1">
                {[
                  { id: 'info', label: 'Личные данные', icon: <User size={20} /> },
                  { id: 'settings', label: 'Настройки', icon: <Settings size={20} /> },
                  { id: 'progress', label: 'Прогресс', icon: <BarChart3 size={20} /> },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-light/20 text-primary font-medium'
                        : 'text-neutral-600 hover:bg-neutral-100'
                    }`}
                  >
                    <span className="mr-3">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-neutral-200">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center p-3 rounded-lg text-error hover:bg-error/10 transition-colors"
                >
                  <LogOut size={20} className="mr-3" />
                  <span>Выйти</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="card p-6">
            {activeTab === 'info' && (
              <>
                <h2 className="text-xl font-semibold mb-6 flex items-center">
                  <User size={20} className="mr-2 text-primary" />
                  Личные данные
                </h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-1">Имя или ник</label>
                      <input
                        className="input w-full"
                        value={userData.nickname}
                        onChange={e => setUserData({ ...userData, name: e.target.value })}
                        readOnly={!isEditing}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Возраст</label>
                      <input
                        className="input w-full"
                        type="number"
                        value={userData.age}
                        onChange={e => setUserData({ ...userData, age: +e.target.value })}
                        readOnly={!isEditing}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-1">Пол</label>
                      <input
                        className="input w-full"
                        value={userData.gender}
                        onChange={e => setUserData({ ...userData, gender: e.target.value })}
                        readOnly={!isEditing}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <input
                        className="input w-full"
                        value={userData.email}
                        onChange={e => setUserData({ ...userData, email: e.target.value })}
                        readOnly={!isEditing}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Дата регистрации</label>
                    <input className="input w-full" value={userData.createdAt} readOnly />
                  </div>

                  <div className="flex justify-end gap-4">
                    {isEditing ? (
                      <>
                        <button onClick={handleSave} className="btn btn-success">
                          Сохранить
                        </button>
                        <button onClick={() => setIsEditing(false)} className="btn btn-outline">
                          Отменить
                        </button>
                      </>
                    ) : (
                      <button onClick={() => setIsEditing(true)} className="btn btn-primary">
                        Редактировать
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
            {activeTab === 'settings' && <p>Настройки (в разработке)</p>}
            {activeTab === 'progress' && <p>Прогресс (в разработке)</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
