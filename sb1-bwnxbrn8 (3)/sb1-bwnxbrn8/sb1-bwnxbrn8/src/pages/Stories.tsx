import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
  arrayUnion,
  arrayRemove
} from 'firebase/firestore';
import { db, auth } from '../firebase';
import {
  Search,
  BookOpen,
  User,
  Heart,
  Clock,
  Share2,
  Bookmark,
  Flag,
  Plus
} from 'lucide-react';

interface Story {
  id: string;
  title: string;
  preview: string;
  content: string;
  author: string;
  authorId: string;
  authorType: 'teen' | 'psychologist';
  likes: number;
  likedBy: string[];
  savedBy: string[];
  category: 'anxiety' | 'stress' | 'relationships' | 'school';
  timeToRead: number;
  date: string; // Будет храниться как строка для отображения
}

export const Stories: React.FC = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newStory, setNewStory] = useState({
    title: '',
    preview: '',
    content: '',
    category: 'anxiety'
  });

  const navigate = useNavigate();
  const user = auth.currentUser;

  // Загружаем истории из Firestore
  const fetchStories = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, 'stories'));
      const loadedStories = querySnapshot.docs.map(docSnap => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          ...data,
          date: data.date?.toDate
            ? data.date.toDate().toLocaleDateString('ru-RU')
            : 'Неизвестно'
        } as Story;
      });
      setStories(loadedStories);
    } catch (err) {
      console.error('Ошибка загрузки историй:', err);
      setError('Не удалось загрузить истории');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStories();
  }, []);

  // Фильтрация историй
  const filteredStories = stories.filter((story) => {
    const matchesCategory = activeCategory === 'all' || story.category === activeCategory;
    const matchesSearch =
      searchQuery === '' ||
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.preview.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Лайк
  const toggleLike = async (storyId: string) => {
    if (!user) return;
    const storyRef = doc(db, 'stories', storyId);
    const story = stories.find(s => s.id === storyId);
    if (!story) return;

    const alreadyLiked = story.likedBy?.includes(user.uid);
    await updateDoc(storyRef, {
      likes: alreadyLiked ? story.likes - 1 : story.likes + 1,
      likedBy: alreadyLiked ? arrayRemove(user.uid) : arrayUnion(user.uid)
    });

    setStories(prev =>
      prev.map(s =>
        s.id === storyId
          ? {
              ...s,
              likes: alreadyLiked ? s.likes - 1 : s.likes + 1,
              likedBy: alreadyLiked
                ? s.likedBy.filter(id => id !== user.uid)
                : [...s.likedBy, user.uid]
            }
          : s
      )
    );
  };

  // Сохранение
  const toggleSave = async (storyId: string) => {
    if (!user) return;
    const storyRef = doc(db, 'stories', storyId);
    const story = stories.find(s => s.id === storyId);
    if (!story) return;

    const alreadySaved = story.savedBy?.includes(user.uid);
    await updateDoc(storyRef, {
      savedBy: alreadySaved ? arrayRemove(user.uid) : arrayUnion(user.uid)
    });

    setStories(prev =>
      prev.map(s =>
        s.id === storyId
          ? {
              ...s,
              savedBy: alreadySaved
                ? s.savedBy.filter(id => id !== user.uid)
                : [...s.savedBy, user.uid]
            }
          : s
      )
    );
  };

  // Добавить новую историю
  const addStory = async () => {
    if (!user) return;
    await addDoc(collection(db, 'stories'), {
      ...newStory,
      author: user.nickname || user.email || 'Аноним',
      authorId: user.uid,
      authorType: 'teen',
      likes: 0,
      likedBy: [],
      savedBy: [],
      timeToRead: Math.ceil(newStory.content.split(' ').length / 150),
      date: serverTimestamp()
    });
    setShowForm(false);
    setNewStory({ title: '', preview: '', content: '', category: 'anxiety' });
    fetchStories();
  };

  if (loading) {
    return <p className="text-center mt-10 text-neutral-600">Загрузка историй...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  return (
    <div className="pt-20 pb-10 px-4 md:px-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Истории и советы</h1>
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Добавить историю
        </button>
      </div>

      {/* Форма добавления */}
      {showForm && (
        <div className="mb-8 p-6 border rounded-lg bg-neutral-50">
          <input
            type="text"
            placeholder="Заголовок"
            value={newStory.title}
            onChange={(e) => setNewStory({ ...newStory, title: e.target.value })}
            className="input mb-3 w-full"
          />
          <textarea
            placeholder="Краткий анонс"
            value={newStory.preview}
            onChange={(e) => setNewStory({ ...newStory, preview: e.target.value })}
            className="input mb-3 w-full"
          />
          <textarea
            placeholder="Основной текст истории"
            value={newStory.content}
            onChange={(e) => setNewStory({ ...newStory, content: e.target.value })}
            className="input mb-3 w-full"
          />
          <select
            value={newStory.category}
            onChange={(e) => setNewStory({ ...newStory, category: e.target.value })}
            className="input mb-3 w-full"
          >
            <option value="anxiety">Тревожность</option>
            <option value="stress">Стресс</option>
            <option value="relationships">Отношения</option>
            <option value="school">Учёба</option>
          </select>
          <div className="flex gap-3">
            <button onClick={addStory} className="btn btn-primary">
              Добавить
            </button>
            <button onClick={() => setShowForm(false)} className="btn btn-neutral">
              Отмена
            </button>
          </div>
        </div>
      )}

      {/* Поле поиска */}
      <div className="relative mb-6">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400"
          size={20}
        />
        <input
          type="text"
          className="input w-full pl-10"
          placeholder="Искать истории и советы..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Список историй */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredStories.map((story) => (
          <div
            key={story.id}
            onClick={() => navigate(`/stories/${story.id}`)}
            className="card cursor-pointer hover:translate-y-[-5px]"
          >
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    story.authorType === 'psychologist'
                      ? 'bg-secondary-light'
                      : 'bg-primary-light'
                  }`}
                >
                  {story.authorType === 'psychologist' ? (
                    <User className="text-secondary" size={20} />
                  ) : (
                    <BookOpen className="text-primary" size={20} />
                  )}
                </div>
                <div className="ml-3">
                  <p className="font-medium">{story.author}</p>
                  <p className="text-sm text-neutral-500">{story.date}</p>
                </div>
                <div className="ml-auto flex items-center text-neutral-500">
                  <Clock size={16} className="mr-1" />
                  <span className="text-sm">{story.timeToRead} мин</span>
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
              <p className="text-neutral-600 mb-4">{story.preview}</p>

              <div className="flex justify-between items-center pt-4 border-t border-neutral-100">
                <div className="flex space-x-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(story.id);
                    }}
                    className={`flex items-center text-sm ${
                      story.likedBy?.includes(user?.uid || '')
                        ? 'text-accent'
                        : 'text-neutral-500 hover:text-accent'
                    }`}
                  >
                    <Heart
                      size={18}
                      className={
                        story.likedBy?.includes(user?.uid || '')
                          ? 'fill-accent'
                          : ''
                      }
                    />
                    <span className="ml-1">{story.likes}</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSave(story.id);
                    }}
                    className={`flex items-center text-sm ${
                      story.savedBy?.includes(user?.uid || '')
                        ? 'text-primary'
                        : 'text-neutral-500 hover:text-primary'
                    }`}
                  >
                    <Bookmark
                      size={18}
                      className={
                        story.savedBy?.includes(user?.uid || '')
                          ? 'fill-primary'
                          : ''
                      }
                    />
                    <span className="ml-1">Сохранить</span>
                  </button>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigator.share({
                        title: story.title,
                        text: story.preview
                      });
                    }}
                    className="text-neutral-500 hover:text-primary"
                    aria-label="Поделиться"
                  >
                    <Share2 size={18} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert('Жалоба отправлена');
                    }}
                    className="text-neutral-500 hover:text-error"
                    aria-label="Пожаловаться"
                  >
                    <Flag size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredStories.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="mx-auto text-neutral-400 mb-3" size={40} />
          <h3 className="text-xl font-medium text-neutral-700 mb-2">
            Историй не найдено
          </h3>
          <p className="text-neutral-500">
            Попробуй изменить поисковый запрос или выбрать другую категорию
          </p>
        </div>
      )}
    </div>
  );
};
