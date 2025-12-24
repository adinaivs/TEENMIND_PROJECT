import React, { useState, useEffect } from 'react';
import { Calendar, BookMarked, Edit3, ChevronLeft, ChevronRight, Save } from 'lucide-react';
import { db, auth } from '../firebase';
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

type MoodEntry = {
  date: Date;
  mood: 1 | 2 | 3 | 4 | 5;
  text: string;
  userId: string;
};

export const Diary: React.FC = () => {
  const [user, setUser] = useState(auth.currentUser);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMood, setCurrentMood] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [diaryText, setDiaryText] = useState('');
  const [entries, setEntries] = useState<MoodEntry[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      console.log('Auth state changed:', u?.uid ?? null);
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  // Загрузка с детальным логом и fallback (без сортировки) — чтобы понять проблему
  useEffect(() => {
    const fetchEntries = async () => {
      if (!user) {
        setEntries([]);
        return;
      }

      try {
        console.log('Fetch entries: пытаюсь запросить с orderBy date...');
        const q = query(
          collection(db, 'diaryEntries'),
          where('userId', '==', user.uid),
          orderBy('date', 'desc')
        );
        const snapshot = await getDocs(q);
        console.log('Fetch entries: snapshot.size =', snapshot.size);
        const loadedEntries: MoodEntry[] = snapshot.docs.map((d) => {
          const data = d.data();
          const date = data.date?.toDate ? data.date.toDate() : data.date?.seconds ? new Date(data.date.seconds * 1000) : new Date(data.date);
          return {
            date,
            mood: data.mood,
            text: data.text,
            userId: data.userId,
          };
        });
        setEntries(loadedEntries);
        console.log('Fetch entries: загружено', loadedEntries.length);
      } catch (err: any) {
        console.error('Fetch entries: ошибка при запросе с orderBy:', err);
        const msg = err?.message || String(err);

        // Если требуется индекс — делаем fallback без orderBy, но предупреждаем пользователя
        if (msg.includes('requires an index') || msg.includes('index')) {
          console.warn('Fetch entries: запрос требует композитный индекс. Пробую fallback без сортировки...');
          try {
            const q2 = query(collection(db, 'diaryEntries'), where('userId', '==', user.uid));
            const snapshot2 = await getDocs(q2);
            console.log('Fallback snapshot.size =', snapshot2.size);
            const loadedEntries: MoodEntry[] = snapshot2.docs.map((d) => {
              const data = d.data();
              const date = data.date?.toDate ? data.date.toDate() : data.date?.seconds ? new Date(data.date.seconds * 1000) : new Date(data.date);
              return {
                date,
                mood: data.mood,
                text: data.text,
                userId: data.userId,
              };
            });
            setEntries(loadedEntries);
            alert('Данные загружены без сортировки. Чтобы включить сортировку по дате, создайте композитный индекс (userId ASC, date DESC) в Firebase Console → Firestore → Indexes.');
          } catch (err2: any) {
            console.error('Fallback also failed:', err2);
            alert('Не удалось загрузить записи: ' + (err2?.message || err2));
          }
        } else if (msg.includes('Missing or insufficient permissions') || msg.includes('permission')) {
          console.error('Fetch entries: проблема с правами доступа (rules). Проверь правила безопасности Firestore.');
          alert('Ошибка прав доступа к Firestore. Проверь правила безопасности (Firestore rules). Подробнее в консоли.');
        } else {
          alert('Не удалось загрузить записи. Подробности в консоли: ' + msg);
        }
      }
    };

    fetchEntries();
  }, [user]);

  // календарные функции (как было)
  const getMonthData = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;

    const monthData: (Date | null)[][] = [];
    let day = 1;
    for (let i = 0; i < 6; i++) {
      const week: (Date | null)[] = [];
      for (let j = 0; j < 7; j++) {
        if ((i === 0 && j < startDay) || day > daysInMonth) week.push(null);
        else week.push(new Date(year, month, day++));
      }
      monthData.push(week);
      if (day > daysInMonth) break;
    }
    return monthData;
  };

  const getEntryForDate = (date: Date) =>
    entries.find(
      (e) =>
        e.date.getFullYear() === date.getFullYear() &&
        e.date.getMonth() === date.getMonth() &&
        e.date.getDate() === date.getDate()
    );

  const handleDateSelect = (date: Date | null) => {
    if (!date) return;
    setSelectedDate(date);
    const entry = getEntryForDate(date);
    if (entry) {
      setCurrentMood(entry.mood);
      setDiaryText(entry.text);
    } else {
      setCurrentMood(3);
      setDiaryText('');
    }
  };

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  // сохранение с верификацией и логом
  const handleSaveEntry = async () => {
    if (!user) {
      alert('Пользователь не авторизован');
      return;
    }

    const entryId = `${user.uid}_${selectedDate.toISOString().split('T')[0]}`;
    const newEntry: MoodEntry = {
      date: selectedDate,
      mood: currentMood,
      text: diaryText,
      userId: user.uid,
    };

    try {
      console.log('Saving entry', entryId, newEntry);
      await setDoc(doc(db, 'diaryEntries', entryId), {
        ...newEntry,
        date: Timestamp.fromDate(newEntry.date),
      });
      console.log('Saved doc, проверяю наличие...');

      // проверяем что документ действительно записался (поможет понять — блокирует ли rules запись)
      const saved = await getDoc(doc(db, 'diaryEntries', entryId));
      if (saved.exists()) {
        console.log('Verified saved doc:', saved.id, saved.data());
      } else {
        console.warn('Документ отсутствует после записи — возможно правила блокируют запись (или запись не дошла).');
      }

      setEntries([
        ...entries.filter((e) => e.date.toDateString() !== selectedDate.toDateString()),
        newEntry,
      ]);
      alert('Запись сохранена!');
    } catch (err: any) {
      console.error('Ошибка при сохранении:', err);
      const msg = err?.message || String(err);
      if (msg.includes('Missing or insufficient permissions') || msg.includes('permission')) {
        alert('Ошибка записи: недостаточно прав. Проверь правила безопасности Firestore (см. консоль).');
      } else {
        alert('Ошибка при сохранении записи: ' + msg);
      }
    }
  };

  const getMoodEmoji = (mood: 1 | 2 | 3 | 4 | 5) => ['😞','😔','😐','🙂','😄'][mood-1];
  const getMoodColor = (mood: 1 | 2 | 3 | 4 | 5) => ['bg-red-100','bg-orange-100','bg-yellow-100','bg-green-100','bg-blue-100'][mood-1];
  const getFormattedDate = (date: Date) => date.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const monthData = getMonthData();
  const weekdays = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];

  return (
    <div className="pt-20 pb-10 px-4 md:px-8 max-w-5xl mx-auto">
      {/* === UI тот же самый, как было у тебя — вставляй сюда свою разметку (в примере ниже она сохранена) */}
      <h1 className="text-3xl font-bold mb-2 text-center">Дневник настроения</h1>
      <p className="text-neutral-600 text-center mb-8">Отслеживай свои эмоции и настроение, чтобы лучше понимать себя</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* календарь */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center">
              <Calendar className="mr-2 text-primary" size={20}/> Календарь настроения
            </h2>
            <div className="flex items-center space-x-2">
              <button onClick={handlePrevMonth} className="p-1 rounded-full hover:bg-neutral-100"><ChevronLeft size={20}/></button>
              <span className="font-medium">{currentDate.toLocaleDateString('ru-RU',{ month:'long', year:'numeric'})}</span>
              <button onClick={handleNextMonth} className="p-1 rounded-full hover:bg-neutral-100"><ChevronRight size={20}/></button>
            </div>
          </div>

          <div className="mt-4">
            <div className="grid grid-cols-7 mb-2">
              {weekdays.map(day => <div key={day} className="text-center text-sm font-medium text-neutral-500">{day}</div>)}
            </div>

            <div className="border rounded-lg overflow-hidden">
              {monthData.map((week,i)=>(
                <div key={i} className="grid grid-cols-7 border-b last:border-b-0">
                  {week.map((day,j)=> {
                    if(!day) return <div key={`empty-${j}`} className="aspect-square p-1 bg-neutral-50"/>
                    const entry = getEntryForDate(day);
                    const isToday = day.toDateString() === new Date().toDateString();
                    const isSelected = day.toDateString() === selectedDate.toDateString();
                    return (
                      <button key={day.toString()} onClick={()=>handleDateSelect(day)}
                        className={`aspect-square p-1 relative hover:bg-neutral-100 ${isSelected?'bg-primary-light/30':''}`}>
                        <div className={`w-full h-full flex flex-col items-center justify-center rounded-lg ${isToday?'border-2 border-primary':''}`}>
                          <span className={`text-sm ${isToday?'font-bold text-primary':''}`}>{day.getDate()}</span>
                          {entry && <span className="mood-emoji text-lg">{getMoodEmoji(entry.mood)}</span>}
                        </div>
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-4 space-x-4">
              {[1,2,3,4,5].map(mood=>(
                <div key={mood} className="flex flex-col items-center">
                  <span className="text-xl">{getMoodEmoji(mood as 1|2|3|4|5)}</span>
                  <div className={`mt-1 w-4 h-4 rounded-full ${getMoodColor(mood as 1|2|3|4|5)}`}></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* дневник */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center">
              <BookMarked className="mr-2 text-primary" size={20}/> Запись в дневнике
            </h2>
            <div className="text-neutral-500 text-sm">{getFormattedDate(selectedDate)}</div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-2">Как ты себя чувствуешь сегодня?</label>
            <div className="flex justify-between">
              {[1,2,3,4,5].map(mood=>(
                <button key={mood} onClick={()=>setCurrentMood(mood as 1|2|3|4|5)}
                  className={`mood-emoji p-2 rounded-full ${currentMood===mood?'bg-primary-light text-primary scale-110':'hover:bg-neutral-100'}`}>
                  {getMoodEmoji(mood as 1|2|3|4|5)}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="diary-text" className="block text-sm font-medium text-neutral-700 mb-2 flex items-center">
              <Edit3 className="mr-2" size={16}/> Что ты чувствуешь сегодня?
            </label>
            <textarea id="diary-text" rows={8} className="input w-full" placeholder="Опиши свои чувства, мысли и события дня..." value={diaryText} onChange={(e)=>setDiaryText(e.target.value)}/>
          </div>

          <button onClick={handleSaveEntry} className="btn btn-primary w-full">
            <Save className="mr-2" size={20}/> Сохранить запись
          </button>
        </div>
      </div>

      {/* История записей */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">История записей</h2>
        {entries.length===0 ? (
          <div className="text-center py-8 bg-neutral-50 rounded-2xl">
            <BookMarked className="mx-auto text-neutral-400 mb-3" size={40}/>
            <h3 className="text-xl font-medium text-neutral-700 mb-2">Пока нет записей</h3>
            <p className="text-neutral-500">Начни вести дневник, чтобы видеть историю своего настроения</p>
          </div>
        ):(
          <div className="space-y-4">
            {entries.sort((a,b)=>b.date.getTime()-a.date.getTime()).map((entry,index)=>(
              <div key={index} className="card p-6 hover:translate-y-[-2px]" onClick={()=>handleDateSelect(entry.date)}>
                <div className="flex justify-between items-center mb-3">
                  <div className="font-medium">{getFormattedDate(entry.date)}</div>
                  <div className="text-2xl">{getMoodEmoji(entry.mood)}</div>
                </div>
                <p className="text-neutral-600 line-clamp-2">{entry.text}</p>
                <button className="text-primary text-sm font-medium mt-2 hover:underline" onClick={(e)=>{e.stopPropagation(); handleDateSelect(entry.date)}}>Открыть полностью</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
