import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-neutral-200 mt-auto">
      <div className="container mx-auto py-8 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center space-x-2">
              <Heart className="text-accent" size={24} fill="#F87171" />
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                TeenMind
              </span>
            </Link>
            <p className="mt-3 text-neutral-600">
              Безопасная платформа для поддержки психического здоровья подростков.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-neutral-800 mb-4">Навигация</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-neutral-600 hover:text-primary">Главная</Link></li>
              <li><Link to="/chat" className="text-neutral-600 hover:text-primary">Чат-помощь</Link></li>
              <li><Link to="/stories" className="text-neutral-600 hover:text-primary">Истории</Link></li>
              <li><Link to="/goals" className="text-neutral-600 hover:text-primary">Цели</Link></li>
              <li><Link to="/diary" className="text-neutral-600 hover:text-primary">Дневник</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-neutral-800 mb-4">Помощь</h4>
            <ul className="space-y-2">
              <li><Link to="/sos" className="text-error font-medium hover:underline">Экстренная помощь</Link></li>
              <li><Link to="/" className="text-neutral-600 hover:text-primary">Контакты</Link></li>
              <li><Link to="/" className="text-neutral-600 hover:text-primary">О проекте</Link></li>
              <li><Link to="/" className="text-neutral-600 hover:text-primary">Часто задаваемые вопросы</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-neutral-800 mb-4">Связаться с нами</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-neutral-600 hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-neutral-600 hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-neutral-600 hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
            </div>
            <p className="text-neutral-600">support@teenmind.ru</p>
          </div>
        </div>
        
        <div className="border-t border-neutral-200 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-600 text-sm mb-4 md:mb-0">
            © 2025 TeenMind. Все права защищены.
          </p>
          <div className="flex space-x-6">
            <Link to="/" className="text-neutral-600 hover:text-primary text-sm">Политика конфиденциальности</Link>
            <Link to="/" className="text-neutral-600 hover:text-primary text-sm">Условия использования</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;