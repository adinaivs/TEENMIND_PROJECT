import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, MessageSquare } from 'lucide-react';

type Message = {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
};

const psychologists = [
  {
    id: 'anna',
    name: 'Анна Садыкова',
    phone: '+996 555 111 222',
    photo: '/images/psych_anna.jpg',
    description: 'Психотерапевт, 8 лет опыта. Работа с тревожностью и самооценкой.',
    review: 'Анна помогла мне понять себя. — Алина, 16',
    price: '1500 сом / 45 минут',
  },
  {
    id: 'aidana',
    name: 'Айдана Бекова',
    phone: '+996 555 333 444',
    photo: '/images/psych_aidana.jpg',
    description: 'Специалист по подростковым кризисам и буллингу.',
    review: 'Очень добрая и понимающая. — Тимур, 17',
    price: '1200 сом / 40 минут',
  },
  {
    id: 'sanjar',
    name: 'Санжар Эсенов',
    phone: '+996 777 888 999',
    photo: '/images/psych_sanjar.jpg',
    description: 'Психолог-консультант. Помощь в сложных ситуациях.',
    review: 'Он действительно слушает. — Жанара, 15',
    price: '1300 сом / 50 минут',
  },
];

export const Chat: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bot' | 'psychologist'>('bot');
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const botWelcomeMessage: Message = {
    id: 'welcome-bot',
    sender: 'bot',
    text: 'Привет! Я TeenMind бот 🌸 Я могу тебя выслушать и поддержать. Расскажи, что у тебя на душе?',
    timestamp: new Date(),
  };

  useEffect(() => {
    if (activeTab === 'bot') {
      setMessages([botWelcomeMessage]);
    } else {
      setMessages([]);
    }
  }, [activeTab]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: newMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setNewMessage('');

    setTimeout(() => {
      const responseText = getBotResponse(newMessage);
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: responseText,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, responseMessage]);
    }, 1000);
  };

  const getBotResponse = (message: string) => {
    const lower = message.toLowerCase();

    const responses: { [key: string]: string[] } = {
      sad: [
        'Мне жаль, что ты чувствуешь грусть 💙 Это естественно, иногда мы все так себя чувствуем.',
        'Грусть бывает тяжёлой... но она пройдёт. Хочешь рассказать подробнее?',
        'Понимаю... Иногда помогает написать, что именно делает тебя грустным.',
      ],
      anxiety: [
        'Тревога может быть очень неприятной 😔 Попробуй сделать глубокий вдох.',
        'Что вызывает у тебя тревогу? Я готов выслушать.',
        'Иногда помогает немного отвлечься — музыка, прогулка или дыхание.',
      ],
      anger: [
        'Злость — это тоже важное чувство 🔥 Главное выражать её безопасно.',
        'Что именно вызвало твою злость?',
        'Попробуй рассказать о ситуации — это может облегчить состояние.',
      ],
      crisis: [
        'Пожалуйста, если тебе тяжело — нажми на кнопку SOS или обратись к взрослому 🙏 Ты не один.',
        'Очень важно сейчас не оставаться одному. Поговори с тем, кому доверяешь.',
        'Ты ценен и важен 💚 Пожалуйста, попроси о помощи прямо сейчас.',
      ],
      default: [
        'Спасибо, что поделился 🌷 Хочешь рассказать подробнее?',
        'Я рядом, слушаю тебя 👂',
        'Иногда бывает сложно подобрать слова, но ты можешь написать всё, что чувствуешь.',
      ],
    };

    if (lower.includes('грустно') || lower.includes('печально')) {
      return random(responses.sad);
    }
    if (lower.includes('тревога') || lower.includes('страх') || lower.includes('волнуюсь')) {
      return random(responses.anxiety);
    }
    if (lower.includes('злость') || lower.includes('злюсь') || lower.includes('раздраж')) {
      return random(responses.anger);
    }
    if (lower.includes('не хочу жить') || lower.includes('суицид') || lower.includes('умере')) {
      return random(responses.crisis);
    }
    return random(responses.default);
  };

  const random = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

  return (
    <div className="pt-20 pb-10 px-4 md:px-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">С кем ты хочешь поговорить?</h1>

      {/* Tabs */}
      <div className="flex justify-center mb-6">
        <div className="bg-neutral-100 p-1 rounded-xl flex">
          <button
            onClick={() => setActiveTab('bot')}
            className={`flex items-center px-6 py-3 rounded-lg ${
              activeTab === 'bot' ? 'bg-white shadow-md text-primary font-medium' : 'text-neutral-500 hover:text-neutral-700'
            }`}
          >
            <Bot size={20} className="mr-2" />
            ИИ-чатбот
          </button>
          <button
            onClick={() => setActiveTab('psychologist')}
            className={`flex items-center px-6 py-3 rounded-lg ${
              activeTab === 'psychologist'
                ? 'bg-white shadow-md text-primary font-medium'
                : 'text-neutral-500 hover:text-neutral-700'
            }`}
          >
            <User size={20} className="mr-2" />
            Психолог
          </button>
        </div>
      </div>

      {/* Психологи */}
      {activeTab === 'psychologist' && (
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {psychologists.map((ps) => (
            <div
              key={ps.id}
              className="w-full sm:w-[280px] bg-white border rounded-xl shadow-md p-4 flex flex-col items-center border-neutral-200"
            >
              <img src={ps.photo} alt={ps.name} className="w-20 h-20 rounded-full object-cover mb-3" />
              <h3 className="text-lg font-semibold">{ps.name}</h3>
              <p className="text-sm text-neutral-600 text-center">{ps.description}</p>
              <p className="text-sm text-neutral-500 mt-2">📞 {ps.phone}</p>
              <p className="text-sm font-medium text-green-700 mt-2">💸 {ps.price}</p>
              <p className="text-xs text-neutral-400 italic mt-2">⭐ “{ps.review}”</p>

              <a
                href={`https://wa.me/${ps.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-4 w-full text-center"
              >
                Записаться
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Чат ИИ */}
      {activeTab === 'bot' && (
        <>
          <div className="bg-primary-light/20 border border-primary-light rounded-xl p-4 mb-6">
            <div className="flex items-start">
              <MessageSquare className="text-primary mt-1 flex-shrink-0" size={20} />
              <div className="ml-3">
                <h3 className="font-medium text-primary">Важная информация</h3>
                <p className="text-sm text-neutral-700">
                  Чат-бот не заменяет живого специалиста. В экстренных ситуациях нажми на кнопку SOS.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-neutral-200">
            <div className="h-96 overflow-y-auto p-4 bg-neutral-50">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-400">
                  <MessageSquare size={40} className="mb-2 opacity-50" />
                  <p>Начни общение, отправив сообщение</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                          message.sender === 'user'
                            ? 'bg-primary text-white rounded-tr-none'
                            : 'bg-neutral-200 text-neutral-800 rounded-tl-none'
                        }`}
                      >
                        <div className="flex items-center mb-1">
                          {message.sender === 'user' ? (
                            <span className="text-xs opacity-80">Ты</span>
                          ) : (
                            <div className="flex items-center">
                              <Bot size={16} className="mr-1 opacity-80" />
                              <span className="text-xs opacity-80">TeenMind Бот</span>
                            </div>
                          )}
                        </div>
                        <p className="whitespace-pre-wrap break-words">{message.text}</p>
                        <div className="text-right text-xs opacity-70">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Ввод */}
            <div className="p-4 border-t border-neutral-200 bg-white">
              <div className="flex">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Напиши сообщение..."
                  className="input flex-grow mr-2"
                />
                <button
                  onClick={handleSendMessage}
                  className="btn btn-primary p-3"
                  disabled={newMessage.trim() === ''}
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
