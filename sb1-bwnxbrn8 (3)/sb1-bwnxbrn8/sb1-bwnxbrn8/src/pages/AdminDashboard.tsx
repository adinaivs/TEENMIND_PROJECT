import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, BookOpen, Home } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-20 px-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Админ-панель</h1>
      <p className="text-lg mb-8">
        Добро пожаловать, администратор! Управляйте системой и следите за историями пользователей.
      </p>

      {/* Кнопка перехода на главную */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow transition"
        >
          <Home size={18} />
          На главную
        </button>
      </div>

      {/* Карточки для переходов */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          className="p-6 shadow-lg rounded-2xl border border-gray-200 hover:shadow-xl cursor-pointer transition"
          onClick={() => navigate('/admin/users')}
        >
          <Users className="w-10 h-10 text-blue-600 mb-4" />
          <h2 className="text-xl font-semibold">Пользователи</h2>
          <p className="text-gray-500">Просмотр, редактирование и удаление пользователей</p>
        </div>

        <div
          className="p-6 shadow-lg rounded-2xl border border-gray-200 hover:shadow-xl cursor-pointer transition"
          onClick={() => navigate('/admin/stories')}
        >
          <BookOpen className="w-10 h-10 text-green-600 mb-4" />
          <h2 className="text-xl font-semibold">Истории пользователей</h2>
          <p className="text-gray-500">Просмотр всех историй с возможностью сортировки</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
