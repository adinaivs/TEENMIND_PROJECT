import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, UserPlus, LogIn, UserCircle } from 'lucide-react';
import { auth, db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export const Auth: React.FC = () => {
  const [authType, setAuthType] = useState<'select' | 'register' | 'login'>('select');
  const navigate = useNavigate();

  const handleAnonymousAccess = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-primary-light/20 to-secondary-light/20 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2">
            <Heart className="text-accent" size={28} fill="#F87171" />
            <span className="font-bold text-2xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              TeenMind
            </span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          {authType === 'select' && (
            <div className="animate-fade-in">
              <h1 className="text-2xl font-bold text-center mb-6">Добро пожаловать в TeenMind</h1>
              <p className="text-neutral-600 text-center mb-8">Выбери способ входа на платформу:</p>

              <div className="space-y-4">
                <button
                  onClick={handleAnonymousAccess}
                  className="w-full py-3 px-4 bg-white border-2 border-neutral-200 rounded-xl flex items-center justify-center space-x-3 hover:bg-neutral-50 transition-colors"
                >
                  <UserCircle className="text-neutral-500" size={20} />
                  <span className="font-medium">Продолжить анонимно</span>
                </button>

                <button
                  onClick={() => setAuthType('register')}
                  className="w-full py-3 px-4 bg-white border-2 border-secondary rounded-xl flex items-center justify-center space-x-3 hover:bg-secondary-light/10 transition-colors text-secondary"
                >
                  <UserPlus size={20} />
                  <span className="font-medium">Создать аккаунт</span>
                </button>

                <button
                  onClick={() => setAuthType('login')}
                  className="w-full py-3 px-4 bg-primary rounded-xl flex items-center justify-center space-x-3 hover:bg-primary-dark transition-colors text-white"
                >
                  <LogIn size={20} />
                  <span className="font-medium">Войти в аккаунт</span>
                </button>
              </div>

              <div className="mt-8 text-center text-sm text-neutral-500">
                <p>Продолжая, ты соглашаешься с нашими</p>
                <div className="mt-1">
                  <a href="#" className="text-primary hover:underline">Условиями использования</a>{' и '}
                  <a href="#" className="text-primary hover:underline">Политикой конфиденциальности</a>
                </div>
              </div>
            </div>
          )}

          {authType === 'register' && (
            <div className="animate-fade-in">
              <h1 className="text-2xl font-bold text-center mb-6">Создание аккаунта</h1>
              <form
                className="space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();

                  const nickname = (document.getElementById('nickname') as HTMLInputElement).value;
                  const age = (document.getElementById('age') as HTMLInputElement).value;
                  const gender = (document.getElementById('gender') as HTMLSelectElement).value;
                  const email = (document.getElementById('email') as HTMLInputElement).value;
                  const password = (document.getElementById('password') as HTMLInputElement).value;

                  try {
                    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                    const user = userCredential.user;

await setDoc(doc(db, 'users', user.uid), {
  nickname,
  age: Number(age),
  gender,
  email,
  createdAt: new Date().toLocaleDateString(),
  profileComplete: 70,
  isAdmin: false // <-- добавили булевое поле
});
                    navigate('/');
                  } catch (error: any) {
                    console.error('Ошибка при создании аккаунта:', error.message);
                    alert(error.message);
                  }
                }}
              >
                <input type="text" id="nickname" className="input w-full" placeholder="Имя или никнейм" required />
                <input type="number" id="age" className="input w-full" placeholder="Возраст" required />
                <select id="gender" className="input w-full" required>
                  <option value="">Пол</option>
                  <option value="male">Мужской</option>
                  <option value="female">Женский</option>
                  <option value="other">Другой</option>
                  <option value="prefer_not_to_say">Предпочитаю не указывать</option>
                </select>
                <input type="email" id="email" className="input w-full" placeholder="Email" required />
                <input type="password" id="password" className="input w-full" placeholder="Пароль" required />

                <button type="submit" className="w-full btn btn-primary mt-6">
                  Создать аккаунт
                </button>
              </form>

              <div className="mt-6 text-center">
                <button onClick={() => setAuthType('select')} className="text-primary hover:underline text-sm">
                  Вернуться назад
                </button>
              </div>
            </div>
          )}

{authType === 'login' && (
  <div className="animate-fade-in">
    <h1 className="text-2xl font-bold text-center mb-6">Вход в аккаунт</h1>
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();

        const email = (document.getElementById('login-email') as HTMLInputElement).value;
        const password = (document.getElementById('login-password') as HTMLInputElement).value;

try {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Получаем документ пользователя из Firestore
  const userRef = doc(db, 'users', user.uid);
  const docSnap = await getDoc(userRef);

  if (docSnap.exists()) {
    const data = docSnap.data();
    if (data.isAdmin) {
      navigate('/admin');  // Админ → админка
    } else {
      navigate('/');       // Обычный пользователь → главная
    }
  } else {
    console.error("Документ пользователя не найден!");
    alert("Ошибка: профиль пользователя не найден в базе данных.");
  }
} catch (error: any) {
  console.error('Ошибка входа:', error.message);
  alert('Неверный email или пароль');
}

      }}
    >
      <input type="text" id="login-email" className="input w-full" placeholder="Email" required />
      <input type="password" id="login-password" className="input w-full" placeholder="Пароль" required />

      <button type="submit" className="w-full btn btn-primary mt-6">Войти</button>
    </form>

    <div className="mt-6 text-center">
      <button onClick={() => setAuthType('select')} className="text-primary hover:underline text-sm">
        Вернуться назад
      </button>
    </div>
  </div>
)}
        </div>
      </div>
    </div>
  );
};
