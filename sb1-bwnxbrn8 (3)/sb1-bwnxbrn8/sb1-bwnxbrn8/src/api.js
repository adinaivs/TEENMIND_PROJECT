// client/src/api.js
export const fetchGreeting = async () => {
  try {
    const res = await fetch('http://localhost:5000/api/hello');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Ошибка при получении данных:', error);
    return { message: 'Сервер недоступен' };
  }
};
