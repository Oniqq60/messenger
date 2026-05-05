import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import Login from './pages/Login';
import Register from './pages/Register';
import { mockChats, mockMessages } from './data/mockData';

// --- НАСТРОЙКИ ФОНА ---
// Укажи здесь путь к своей картинке (она должна лежать в папке public)
// Например, если файл лежит в public/bg.jpg, то путь будет '/bg.jpg'
const CUSTOM_WALLPAPER_URL = '/my-bg.jpg'; 

function ChatLayout() {
  const { currentTheme } = useTheme();
  const [chats] = useState(mockChats);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages] = useState(mockMessages);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Состояние для включения обоев
  const [isWallpaperEnabled, setIsWallpaperEnabled] = useState(false);

  const [sidebarWidth, setSidebarWidth] = useState(320);
  const [isResizing, setIsResizing] = useState(false);

  const handleMouseDown = (e) => {
    setIsResizing(true);
    e.preventDefault();
  };
  const handleMouseMove = (e) => {
    if (!isResizing) return;
    const newWidth = Math.min(Math.max(e.clientX, 250), 500);
    setSidebarWidth(newWidth);
  };
  const handleMouseUp = () => setIsResizing(false);

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const handleSendMessage = (chatId, text) => {
    console.log('Отправка сообщения:', text);
  };

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    // Глобальный фон приложения берется из темы
    <div className={`h-screen flex overflow-hidden ${currentTheme.appBg}`}>
      <div style={{ width: sidebarWidth, minWidth: sidebarWidth }} className="h-full transition-all duration-0 relative z-10">
        <Sidebar
          chats={filteredChats}
          selectedChat={selectedChat}
          onSelectChat={setSelectedChat}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      </div>
      
      <div
        onMouseDown={handleMouseDown}
        className={`w-1 cursor-col-resize transition-colors duration-200 z-20 ${isResizing ? 'bg-blue-500' : 'bg-transparent hover:bg-gray-300'}`}
      />
      
      <div className="flex-1 overflow-hidden relative">
        <ChatWindow
          chat={selectedChat}
          messages={messages[selectedChat?.id] || []}
          onSendMessage={handleSendMessage}
          // Передаем настройки фона в чат
          wallpaperUrl={isWallpaperEnabled ? CUSTOM_WALLPAPER_URL : null}
          onToggleWallpaper={() => setIsWallpaperEnabled(!isWallpaperEnabled)}
        />
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/chat" element={<ChatLayout />} />
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;