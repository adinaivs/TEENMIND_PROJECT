import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Heart, Menu, X, User, BookOpen, Target,
  BookMarked, MessageSquare, Home, Shield
} from 'lucide-react';
import logo from '../assets/logo.png';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setIsAuthenticated(true);
        // проверяем поле isadmin в Firestore
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setIsAdmin(data.isAdmin === true);
        }
      } else {
        setIsAuthenticated(false);
        setIsAdmin(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const publicLinks = [
    { name: 'Главная', path: '/', icon: <Home size={20} /> },
    { name: 'Чат-помощь', path: '/chat', icon: <MessageSquare size={20} /> },
    { name: 'Истории', path: '/stories', icon: <BookOpen size={20} /> },
    { name: 'Цели', path: '/goals', icon: <Target size={20} /> },
  ];

  const privateLinks = [
    { name: 'Профиль', path: '/profile', icon: <User size={20} /> },
    { name: 'Дневник', path: '/diary', icon: <BookMarked size={20} /> },
  ];

  // Если админ, добавляем ссылку
  if (isAdmin) {
    privateLinks.push({
      name: 'Админ-панель',
      path: '/admin',
      icon: <Shield size={20} />,
    });
  }

  const navLinks = isAuthenticated ? [...publicLinks, ...privateLinks] : publicLinks;

  return (
    <header
      className={`fixed w-full z-40 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="TeenMind logo" className="w-8 h-8" />
          <span className="font-bold text-xl md:text-2xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            TeenMind
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center space-x-1 font-medium transition-colors ${
                location.pathname === link.path
                  ? 'text-primary'
                  : 'text-neutral-600 hover:text-primary'
              }`}
            >
              {link.icon}
              <span>{link.name}</span>
            </Link>
          ))}
          {!isAuthenticated && (
            <Link to="/auth" className="btn btn-primary">
              Войти
            </Link>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-neutral-800"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg absolute top-full left-0 w-full animate-fade-in">
          <div className="container mx-auto py-4 px-4 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-2 py-2 px-4 rounded-lg ${
                  location.pathname === link.path
                    ? 'bg-primary-light text-primary font-medium'
                    : 'text-neutral-700 hover:bg-neutral-100'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            ))}
            {!isAuthenticated && (
              <Link
                to="/auth"
                className="btn btn-primary w-full"
                onClick={() => setIsOpen(false)}
              >
                Войти
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
