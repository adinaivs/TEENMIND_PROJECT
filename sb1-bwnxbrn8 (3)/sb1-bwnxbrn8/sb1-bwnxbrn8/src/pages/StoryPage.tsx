import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export const StoryPage = () => {
  const { id } = useParams();
  const [story, setStory] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const docRef = doc(db, "stories", id!);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setStory({
            id: docSnap.id,
            ...data,
            date: data.date?.toDate
              ? data.date.toDate().toLocaleDateString("ru-RU", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })
              : "Неизвестно",
          });
        } else {
          setError("История не найдена");
        }
      } catch (e) {
        setError("Ошибка загрузки истории");
      } finally {
        setLoading(false);
      }
    };

    fetchStory();
  }, [id]);

  if (loading) return <p className="p-6 text-gray-600">Загрузка истории...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!story) return <p className="p-6">История не найдена</p>;

  return (
    <div className="pt-20 px-6 max-w-3xl mx-auto">
      <div className="bg-white shadow-xl rounded-2xl border border-gray-200 p-8">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">{story.title}</h1>
        <p className="text-sm text-gray-500 mb-6">
          ✍️ Автор: <span className="font-medium">{story.author}</span> | 📅{" "}
          {story.date}
        </p>
        <p className="text-lg leading-relaxed text-gray-700 whitespace-pre-line">
          {story.content}
        </p>
      </div>
    </div>
  );
};

export default StoryPage;
