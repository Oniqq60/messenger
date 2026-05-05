import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('messenger-theme') || 'light');

  useEffect(() => {
    localStorage.setItem('messenger-theme', theme);
    document.documentElement.className = theme;
  }, [theme]);

  const themes = {
    light: {
      appBg: 'bg-[#F7F9FC]',
      sidebarBg: 'bg-white',
      chatBg: 'bg-white',
      inputBg: 'bg-gray-100',
      text: 'text-gray-900',
      textMuted: 'text-gray-500',
      borderColor: 'border-gray-200',
      hoverBg: 'hover:bg-gray-100',
      activeItemBg: 'bg-blue-50',
      activeItemText: 'text-blue-600',
      msgOwn: 'bg-blue-600 text-white',
      msgOther: 'bg-gray-100 text-gray-900',
      msgTime: 'text-blue-200',
      menuBg: 'bg-white',
      menuItemHover: 'hover:bg-gray-100',
      // Путь к картинке для светлой темы
      wallpaper: '/assets/light1.png', 
    },
    dark: {
      appBg: 'bg-[#0F172A]',
      sidebarBg: 'bg-[#1E293B]',
      chatBg: 'bg-[#0F172A]',
      inputBg: 'bg-[#1E293B]',
      text: 'text-white',
      textMuted: 'text-gray-400',
      borderColor: 'border-gray-700',
      hoverBg: 'hover:bg-gray-700',
      activeItemBg: 'bg-blue-600/20',
      activeItemText: 'text-blue-400',
      msgOwn: 'bg-blue-600 text-white',
      msgOther: 'bg-[#1E293B] text-gray-100',
      msgTime: 'text-blue-300',
      menuBg: 'bg-[#1E293B]',
      menuItemHover: 'hover:bg-gray-700',
      // Путь к картинке для тёмной темы
      wallpaper: '/assets/dark1.png', 
    },
    purple: {
      appBg: 'bg-[#2E1065]',
      sidebarBg: 'bg-[#4C1D95]',
      chatBg: 'bg-[#2E1065]',
      inputBg: 'bg-[#4C1D95]',
      text: 'text-white',
      textMuted: 'text-purple-300',
      borderColor: 'border-purple-800',
      hoverBg: 'hover:bg-purple-900',
      activeItemBg: 'bg-purple-500/30',
      activeItemText: 'text-purple-200',
      msgOwn: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white',
      msgOther: 'bg-[#4C1D95] text-purple-100',
      msgTime: 'text-purple-300',
      menuBg: 'bg-[#4C1D95]',
      menuItemHover: 'hover:bg-purple-800',
      // Путь к картинке для фиолетовой темы
      wallpaper: '/assets/purple.png', 
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, currentTheme: themes[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
};