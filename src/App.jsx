import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import Login from './pages/Login';
import Register from './pages/Register';
import CreationModal from './components/CreationModal'; // Импорт нового окна создания
import { mockChats, mockMessages } from './data/mockData';

// Компонент, который содержит логику интерфейса чата
function ChatLayout() {
  const { currentTheme } = useTheme();
  const [chats, setChats] = useState(mockChats);
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Состояние для модального окна создания (null, 'channel', 'group', 'private')
  const [isCreationOpen, setIsCreationOpen] = useState(null);

  // Фильтрация чатов по поиску
  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Функция создания нового элемента (чат, группа или канал)
  const handleCreate = (newItem) => {
    // Добавляем новый элемент в начало списка
    setChats((prev) => [newItem, ...prev]);
    // Сразу выбираем его
    setSelectedChat(newItem);
  };

  // Простая заглушка для отправки сообщений
  const handleSendMessage = (chatId, text) => {
    console.log('Сообщение отправлено:', text);
  };

  return (
    <div className={`h-screen flex overflow-hidden ${currentTheme.appBg}`}>
      {/* Сайдбар */}
      <div className="w-[320px] flex-shrink-0 h-full relative z-10 border-r border-gray-200 dark:border-gray-800">
        <Sidebar
          chats={filteredChats}
          selectedChat={selectedChat}
          onSelectChat={setSelectedChat}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          // Передаем функции открытия модалок
          onCreateChannel={() => setIsCreationOpen('channel')}
          onCreateGroup={() => setIsCreationOpen('group')}
          onStartChat={() => setIsCreationOpen('private')}
        />
      </div>
      
      {/* Окно чата */}
      <div className="flex-1 overflow-hidden relative">
        <ChatWindow
          chat={selectedChat}
          messages={mockMessages[selectedChat?.id] || []}
          onSendMessage={handleSendMessage}
          // Передаем путь к обоям из текущей темы
          wallpaperUrl={currentTheme.wallpaper} 
          onToggleWallpaper={() => console.log('Toggle wallpaper')}
        />
      </div>

      {/* Рендер модального окна создания, если оно активно */}
      {isCreationOpen && (
        <CreationModal 
          type={isCreationOpen} 
          onClose={() => setIsCreationOpen(null)} 
          onCreate={handleCreate} 
        />
      )}
    </div>
  );
}

// Главный компонент App с маршрутизацией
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