import React, { useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { Search, Trash2 } from 'lucide-react';

interface Story {
  id: string;
  author: string;
  title: string;
  category: string;
  content: string;
  date: any;
  likes: number;
}

const AdminStories: React.FC = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [filteredStories, setFilteredStories] = useState<Story[]>([]);
  const [sortBy, setSortBy] = useState<'date' | 'likes'>('date');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const fetchStories = async () => {
    const q = query(collection(db, 'stories'), orderBy(sortBy, 'desc'));
    const snapshot = await getDocs(q);
    const storiesData: Story[] = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<Story, 'id'>),
    }));
    setStories(storiesData);
    setFilteredStories(storiesData);
  };

  useEffect(() => {
    fetchStories();
  }, [sortBy]);

  useEffect(() => {
    let filtered = [...stories];

    // Поиск
    if (search.trim() !== '') {
      filtered = filtered.filter(
        (story) =>
          story.title.toLowerCase().includes(search.toLowerCase()) ||
          story.author.toLowerCase().includes(search.toLowerCase()) ||
          story.content.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Фильтр по категории
    if (category !== 'all') {
      filtered = filtered.filter((story) => story.category === category);
    }

    setFilteredStories(filtered);
  }, [search, category, stories]);

  // Получаем список категорий
  const categories = ['all', ...new Set(stories.map((s) => s.category))];

  // Удаление истории
  const handleDelete = async (id: string) => {
    if (window.confirm('Вы уверены, что хотите удалить эту историю?')) {
      await deleteDoc(doc(db, 'stories', id));
      fetchStories(); // обновляем список
    }
  };

  return (
    <div className="pt-20 px-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Истории пользователей</h1>

      {/* Панель фильтров */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        {/* Поиск */}
        <div className="relative w-full sm:w-1/2">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Поиск по названию, автору или содержанию..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-primary focus:border-primary transition"
          />
        </div>

        {/* Сортировка */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'date' | 'likes')}
          className="border rounded-xl px-4 py-2 shadow-sm focus:ring-2 focus:ring-primary focus:border-primary transition"
        >
          <option value="date">Сначала новые</option>
          <option value="likes">По лайкам</option>
        </select>

        {/* Фильтр по категории */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-xl px-4 py-2 shadow-sm focus:ring-2 focus:ring-primary focus:border-primary transition"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'Все категории' : cat}
            </option>
          ))}
        </select>
      </div>

      {/* Список историй */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredStories.length > 0 ? (
          filteredStories.map((story) => (
            <div
              key={story.id}
              className="relative p-6 shadow-md rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:-translate-y-1 transition transform"
            >
              {/* Кнопка удаления */}
              <button
                onClick={() => handleDelete(story.id)}
                className="absolute top-3 right-3 text-red-500 hover:text-red-700 transition"
                title="Удалить историю"
              >
                <Trash2 size={20} />
              </button>

              <h2 className="text-xl font-semibold mb-2 line-clamp-1">{story.title}</h2>
              <p className="text-sm text-gray-500 mb-2">
                Автор: <span className="font-medium">{story.author}</span> | Категория:{' '}
                <span className="font-medium">{story.category}</span>
              </p>
              <p className="text-gray-700 mb-3 line-clamp-3">{story.content}</p>
              <div className="text-xs text-gray-400 flex justify-between items-center">
                <span>{story.likes} лайков</span>
                <span>{new Date(story.date.seconds * 1000).toLocaleString()}</span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">Историй не найдено</p>
        )}
      </div>
    </div>
  );
};

export default AdminStories;
