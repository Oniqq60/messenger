import { Search, Menu, Pencil, Users, Megaphone, UserPlus, Bookmark, User, Phone, Settings, Paintbrush, Bookmark as BookmarkIcon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useState, useRef, useEffect } from 'react';
import SettingsMenu from './SettingsMenu';

const Sidebar = ({ chats, selectedChat, onSelectChat, searchQuery, setSearchQuery, onCreateChannel, onCreateGroup, onStartChat }) => {
  const { theme, setTheme, currentTheme } = useTheme();
  
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [activeSettingsSection, setActiveSettingsSection] = useState('main');
  
  const createMenuRef = useRef(null);
  const settingsMenuRef = useRef(null);

  // Закрытие меню при клике вне
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (createMenuRef.current && !createMenuRef.current.contains(e.target)) {
        setShowCreateMenu(false);
      }
      // Закрываем настройки только если клик не внутри SettingsMenu
      if (settingsMenuRef.current && !settingsMenuRef.current.contains(e.target)) {
        // Не закрываем здесь, SettingsMenu сам обработает
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Функция для открытия Избранного
  const openFavorites = () => {
    const savedChat = chats.find(chat => chat.isSaved);
    if (savedChat) {
      onSelectChat(savedChat);
    }
    setShowSettingsMenu(false);
    setActiveSettingsSection('main');
  };

  return (
    <div className={`h-full ${currentTheme.sidebarBg} flex flex-col border-r ${currentTheme.borderColor} relative`}>
      
      {/* === ШАПКА === */}
      <div className="p-4 pb-2 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
              A
            </div>
            <div>
              <h2 className={`font-bold text-lg leading-tight ${currentTheme.text}`}>Артём</h2>
              <p className={`text-xs ${currentTheme.textMuted}`}>@artem_messenger</p>
            </div>
          </div>
          
          <button 
            onClick={() => {
                setShowSettingsMenu(true);
                setActiveSettingsSection('main');
            }}
            className={`p-2 rounded-full ${currentTheme.hoverBg} transition ${currentTheme.text}`}
          >
            <Menu size={24} />
          </button>
        </div>

        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${currentTheme.inputBg} transition-all`}>
          <Search size={18} className={currentTheme.textMuted} />
          <input
            type="text"
            placeholder="Поиск..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full bg-transparent outline-none text-sm ${currentTheme.text}`}
          />
        </div>
      </div>

      {/* === СПИСОК ЧАТОВ === */}
      <div className="flex-1 overflow-y-auto px-2 pb-20 space-y-1 custom-scrollbar">
        {chats.map((chat) => (
          <button
            key={chat.id}
            onClick={() => onSelectChat(chat)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-left ${
              selectedChat?.id === chat.id
                ? `${currentTheme.activeItemBg} ${currentTheme.activeItemText}`
                : `${currentTheme.text} ${currentTheme.hoverBg}`
            }`}
          >
            <div className="relative flex-shrink-0">
              {chat.isSaved ? (
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                   selectedChat?.id === chat.id ? 'bg-blue-500/20 text-blue-500' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                }`}>
                  <BookmarkIcon size={24} />
                </div>
              ) : (
                <>
                  <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></span>
                  )}
                </>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <h3 className={`font-semibold text-sm truncate ${chat.isSaved ? 'text-blue-500' : ''}`}>
                  {chat.name}
                </h3>
                <span className={`text-[10px] ${currentTheme.textMuted}`}>{chat.time}</span>
              </div>
              <div className="flex justify-between items-center">
                <p className={`text-xs truncate ${currentTheme.textMuted}`}>{chat.lastMessage}</p>
                {chat.unread > 0 && (
                  <span className="ml-2 min-w-[18px] h-[18px] px-1.5 flex items-center justify-center text-[10px] font-bold text-white rounded-full bg-blue-500">
                    {chat.unread}
                  </span>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* === КНОПКА СОЗДАНИЯ (FAB) === */}
      <div className="absolute bottom-6 right-6 z-40 flex flex-col items-end gap-2" ref={createMenuRef}>
        {showCreateMenu && (
          <div className={`mb-2 w-56 rounded-xl shadow-2xl overflow-hidden border ${currentTheme.borderColor} ${currentTheme.menuBg} animate-fade-in`}>
            <button 
              onClick={onCreateChannel}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium ${currentTheme.text} ${currentTheme.menuItemHover} transition`}
            >
              <Megaphone size={18} className="text-blue-500" />
              Новый канал
            </button>
            <button 
              onClick={onCreateGroup}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium ${currentTheme.text} ${currentTheme.menuItemHover} transition`}
            >
              <Users size={18} className="text-green-500" />
              Новая группа
            </button>
            <div className={`h-[1px] ${currentTheme.borderColor} my-1`}></div>
            <button 
              onClick={onStartChat}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium ${currentTheme.text} ${currentTheme.menuItemHover} transition`}
            >
              <UserPlus size={18} className="text-purple-500" />
              Написать сообщение
            </button>
          </div>
        )}

        <button 
          onClick={() => setShowCreateMenu(!showCreateMenu)}
          className="w-14 h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
        >
          <Pencil size={24} />
        </button>
      </div>

      {/* === МЕНЮ НАСТРОЕК ВНУТРИ SIDEBAR === */}
      {showSettingsMenu && activeSettingsSection === 'main' && (
        <div 
          ref={settingsMenuRef}
          className={`absolute top-0 right-0 w-[280px] h-full shadow-2xl z-50 transform transition-transform duration-300 animate-slide-in ${currentTheme.menuBg} border-l ${currentTheme.borderColor}`}
          style={{ animation: 'slideIn 0.3s ease-out' }}
        >
          <div className={`p-4 border-b ${currentTheme.borderColor} flex items-center justify-between`}>
            <span className={`font-bold text-lg ${currentTheme.text}`}>Настройки</span>
            <button 
              onClick={() => {
                setShowSettingsMenu(false);
                setActiveSettingsSection('main');
              }} 
              className={`${currentTheme.textMuted} hover:text-red-500`}
            >
              ✕
            </button>
          </div>
          
          <div className="overflow-y-auto h-full pb-32">
            {/* Главное меню настроек */}
            <div className="p-4 space-y-1">
              {[
                { icon: <User size={18} />, label: 'Мой профиль', section: 'profile' },
                // Кошелёк удалён
                { icon: <Users size={18} />, label: 'Контакты', section: 'contacts' },
                { icon: <Phone size={18} />, label: 'Звонки', section: 'calls' },
                // Избранное теперь открывает чат
                { icon: <Bookmark size={18} />, label: 'Избранное', action: openFavorites },
                { icon: <Settings size={18} />, label: 'Настройки', section: 'appSettings' },
              ].map((item, idx) => (
                <button 
                  key={idx} 
                  onClick={() => {
                    if (item.action) {
                      item.action();
                    } else {
                      setActiveSettingsSection(item.section);
                    }
                  }}
                  className={`w-full flex items-center gap-4 px-3 py-2 rounded-lg text-sm font-medium ${currentTheme.text} ${currentTheme.menuItemHover}`}
                >
                  <span className="text-gray-400">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
            
            {/* Выбор темы */}
            <div className={`px-6 py-4 border-t ${currentTheme.borderColor} mt-2`}>
               <div className="flex items-center gap-3 mb-3 text-sm font-bold text-gray-400 uppercase tracking-wider">
                  <Paintbrush size={16} />
                  Тема
               </div>
               
               <div className="flex gap-2 bg-black/20 p-1.5 rounded-xl">
                  {['light', 'dark', 'purple'].map((t) => (
                     <button
                        key={t}
                        onClick={() => setTheme(t)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
                           theme === t 
                           ? 'bg-white text-black shadow-sm' 
                           : 'text-gray-400 hover:text-white'
                        }`}
                     >
                        {t === 'light' ? 'Светлая' : t === 'dark' ? 'Тёмная' : 'Фиолетовая'}
                     </button>
                  ))}
               </div>
            </div>
          </div>
        </div>
      )}

      {/* === ОТДЕЛЬНЫЕ РАЗДЕЛЫ (Profile, Contacts и т.д.) === */}
      <SettingsMenu 
        isOpen={showSettingsMenu && activeSettingsSection !== 'main'} 
        onClose={() => {
            setShowSettingsMenu(false);
            setActiveSettingsSection('main');
        }} 
        activeSection={activeSettingsSection}
        setActiveSection={setActiveSettingsSection}
      />
    </div>
  );
};

export default Sidebar;