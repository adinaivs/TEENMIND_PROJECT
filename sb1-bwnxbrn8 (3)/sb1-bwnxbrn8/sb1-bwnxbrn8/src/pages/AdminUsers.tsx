import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
  Timestamp,
} from "firebase/firestore";
import { Pencil, Trash2, Shield, Search } from "lucide-react";

interface User {
  id: string;
  email: string;
  nickname: string;
  age: number;
  gender: string;
  isAdmin: boolean;
  createdAt: string;
  profileComplete: number;
}

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [updatedNickname, setUpdatedNickname] = useState("");
  const [updatedAge, setUpdatedAge] = useState<number>(0);

  const [totalUsers, setTotalUsers] = useState(0);

  // 🔍 поиск + фильтры + сортировка
  const [searchQuery, setSearchQuery] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");
  const [sortField, setSortField] = useState("nickname");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const fetchUsers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      const usersData: User[] = querySnapshot.docs.map((doc) => {
        const data = doc.data();
        const createdAt =
          data.createdAt instanceof Timestamp
            ? data.createdAt.toDate().toISOString()
            : data.createdAt || "";

        return {
          id: doc.id,
          email: data.email || "",
          nickname: data.nickname || "",
          age: Number(data.age) || 0,
          gender: data.gender || "",
          isAdmin: data.isAdmin || false,
          createdAt,
          profileComplete: data.profileComplete || 0,
        };
      });

      setUsers(usersData);
      setTotalUsers(usersData.length);
    } catch (error) {
      console.error("Ошибка при загрузке пользователей:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id: string) => {
    if (window.confirm("Вы уверены, что хотите удалить этого пользователя?")) {
      await deleteDoc(doc(db, "users", id));
      setUsers(users.filter((user) => user.id !== id));
      setTotalUsers(users.filter((user) => user.id !== id).length);
    }
  };

  const toggleAdmin = async (id: string, isAdmin: boolean) => {
    await updateDoc(doc(db, "users", id), { isAdmin: !isAdmin });
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, isAdmin: !isAdmin } : user
      )
    );
  };

  const startEdit = (user: User) => {
    setEditingUser(user);
    setUpdatedNickname(user.nickname);
    setUpdatedAge(user.age);
  };

  const saveEdit = async () => {
    if (!editingUser) return;
    await updateDoc(doc(db, "users", editingUser.id), {
      nickname: updatedNickname,
      age: updatedAge,
    });
    setUsers(
      users.map((user) =>
        user.id === editingUser.id
          ? { ...user, nickname: updatedNickname, age: updatedAge }
          : user
      )
    );
    setEditingUser(null);
  };

  // 🔎 применяем фильтры и сортировку
  const filteredUsers = users
    .filter(
      (user) =>
        (user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.nickname.toLowerCase().includes(searchQuery.toLowerCase())) &&
        (genderFilter === "all" || user.gender === genderFilter)
    )
    .sort((a, b) => {
      let valA = a[sortField as keyof User];
      let valB = b[sortField as keyof User];

      if (typeof valA === "string" && typeof valB === "string") {
        return sortOrder === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      if (typeof valA === "number" && typeof valB === "number") {
        return sortOrder === "asc" ? valA - valB : valB - valA;
      }
      return 0;
    });

  if (loading) {
    return (
      <p className="text-center mt-10 text-lg text-gray-600 animate-pulse">
        Загрузка пользователей...
      </p>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Управление пользователями
      </h1>

      {/* Панель фильтров */}
      <div className="flex flex-wrap gap-4 mb-6 items-center">
        <div className="flex items-center bg-white border rounded-lg px-3 shadow-sm">
          <Search className="text-gray-400 mr-2" size={18} />
          <input
            type="text"
            placeholder="Поиск по email или нику"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="outline-none p-2"
          />
        </div>

        <select
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value)}
          className="border p-2 rounded-lg bg-white shadow-sm"
        >
          <option value="all">Все</option>
          <option value="male">Мужчины</option>
          <option value="female">Женщины</option>
        </select>

        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
          className="border p-2 rounded-lg bg-white shadow-sm"
        >
          <option value="nickname">По нику</option>
          <option value="age">По возрасту</option>
          <option value="email">По email</option>
        </select>

        <button
          onClick={() =>
            setSortOrder(sortOrder === "asc" ? "desc" : "asc")
          }
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition"
        >
          {sortOrder === "asc" ? "▲ По возрастанию" : "▼ По убыванию"}
        </button>
      </div>

      {/* Карточка с общим количеством пользователей */}
      <div className="mb-6">
        <div className="bg-white shadow-md rounded-2xl p-5 border border-gray-100 w-64">
          <h2 className="text-gray-500 text-sm">Всего пользователей</h2>
          <p className="text-3xl font-bold text-gray-900">{filteredUsers.length}</p>
        </div>
      </div>

      {/* Таблица пользователей */}
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-blue-100 text-gray-700 uppercase text-sm">
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Ник</th>
              <th className="p-3 border">Возраст</th>
              <th className="p-3 border">Пол</th>
              <th className="p-3 border">Админ</th>
              <th className="p-3 border">Действия</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-gray-50 transition-colors border-b text-gray-700"
              >
                <td className="p-3 border">{user.email}</td>
                <td className="p-3 border">
                  {editingUser?.id === user.id ? (
                    <input
                      type="text"
                      value={updatedNickname}
                      onChange={(e) => setUpdatedNickname(e.target.value)}
                      className="border p-1 rounded w-full"
                    />
                  ) : (
                    user.nickname
                  )}
                </td>
                <td className="p-3 border">
                  {editingUser?.id === user.id ? (
                    <input
                      type="number"
                      value={updatedAge}
                      onChange={(e) => setUpdatedAge(Number(e.target.value))}
                      className="border p-1 rounded w-16"
                    />
                  ) : (
                    user.age
                  )}
                </td>
                <td className="p-3 border">{user.gender}</td>
                <td className="p-3 border">{user.isAdmin ? "Да" : "Нет"}</td>
                <td className="p-3 border flex gap-2">
                  {editingUser?.id === user.id ? (
                    <button
                      onClick={saveEdit}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded transition"
                    >
                      Сохранить
                    </button>
                  ) : (
                    <button
                      onClick={() => startEdit(user)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded transition"
                    >
                      <Pencil size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="bg-red-500 hover:bg-red-600 text-white p-2 rounded transition"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button
                    onClick={() => toggleAdmin(user.id, user.isAdmin)}
                    className={`p-2 rounded transition ${
                      user.isAdmin
                        ? "bg-blue-500 text-white hover:bg-blue-600"
                        : "bg-gray-300 text-black hover:bg-gray-400"
                    }`}
                  >
                    <Shield size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
