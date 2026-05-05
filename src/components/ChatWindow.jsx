import { Send, Phone, Video, MoreHorizontal, Paperclip, Smile, Image as ImageIcon, Eraser, Trash2, BellOff, Bell, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useState, useEffect, useRef } from 'react';
import UserProfileModal from './UserProfileModal';

const ChatWindow = ({ chat, messages, onSendMessage }) => {
  const { currentTheme } = useTheme();
  const [input, setInput] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  // Картинка включена по умолчанию
  const [isWallpaperEnabled, setIsWallpaperEnabled] = useState(true); 
  
  const messagesEndRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSend = () => {
    if (input.trim() && chat) {
      onSendMessage(chat.id, input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    setIsDropdownOpen(false);
  };

  const openProfile = () => {
    setIsProfileOpen(true);
    setIsDropdownOpen(false);
  };

  const toggleWallpaper = () => {
    setIsWallpaperEnabled(!isWallpaperEnabled);
    setIsDropdownOpen(false);
  };

  if (!chat) {
    return (
      <div className={`h-full flex flex-col items-center justify-center text-center p-8 ${currentTheme.chatBg}`}>
        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 ${currentTheme.inputBg}`}>
          <Send size={40} className="text-gray-400" />
        </div>
        <h2 className={`text-xl font-semibold ${currentTheme.text}`}>Выберите чат</h2>
        <p className={`mt-2 text-sm ${currentTheme.textMuted} max-w-xs`}>
          Выберите чат из списка слева или начните новый разговор
        </p>
      </div>
    );
  }

  return (
    // Фон устанавливается динамически из темы
    <div 
      className="h-full flex flex-col relative"
      style={{
        backgroundImage: isWallpaperEnabled && currentTheme.wallpaper ? `url('${currentTheme.wallpaper}')` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundColor: isWallpaperEnabled ? 'transparent' : undefined // Если фон есть, цвет прозрачный, иначе дефолтный
      }}
    >
      {/* Затемнение для читаемости, если фон включен */}
      {isWallpaperEnabled && (
        <div className="absolute inset-0 bg-black/10 pointer-events-none z-0"></div>
      )}

      {/* Шапка чата */}
      <div className={`h-16 px-6 flex items-center justify-between border-b ${currentTheme.borderColor} ${currentTheme.sidebarBg} relative z-10`}>
        <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition" onClick={openProfile}>
          <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full" />
          <div>
            <h2 className={`font-semibold ${currentTheme.text}`}>{chat.name}</h2>
            <p className={`text-xs ${chat.online ? 'text-green-500' : currentTheme.textMuted}`}>
              {chat.online ? 'В сети' : `Был(а) ${chat.lastSeen || 'недавно'}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-500 relative">
          <button className={`p-2 rounded-full transition ${currentTheme.hoverBg}`}><Phone size={20} /></button>
          <button className={`p-2 rounded-full transition ${currentTheme.hoverBg}`}><Video size={20} /></button>
          
          <div className="relative" ref={dropdownRef}>
            <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className={`p-2 rounded-full transition ${currentTheme.hoverBg}`}>
              <MoreHorizontal size={20} />
            </button>

            {isDropdownOpen && (
              <div className={`absolute right-0 top-12 w-64 rounded-xl shadow-xl z-50 overflow-hidden border ${currentTheme.borderColor} ${currentTheme.menuBg} animate-fade-in`}>
                <ul className="py-2 text-sm">
                  <li>
                    <button onClick={toggleMute} className={`w-full flex items-center justify-between px-4 py-3 transition ${currentTheme.menuItemHover}`}>
                      <div className="flex items-center gap-3">
                        {isMuted ? <Bell size={18} className="text-blue-500" /> : <BellOff size={18} className="text-gray-500" />}
                        <span className={currentTheme.text}>{isMuted ? 'Включить уведомления' : 'Отключить уведомления'}</span>
                      </div>
                      <span className="text-gray-400">›</span>
                    </button>
                  </li>
                  <li>
                    <button onClick={openProfile} className={`w-full flex items-center gap-3 px-4 py-3 transition ${currentTheme.menuItemHover}`}>
                      <User size={18} className="text-gray-500" />
                      <span className={currentTheme.text}>Просмотр профиля</span>
                    </button>
                  </li>
                  <li>
                    <button onClick={toggleWallpaper} className={`w-full flex items-center gap-3 px-4 py-3 transition ${currentTheme.menuItemHover}`}>
                      <ImageIcon size={18} className="text-gray-500" />
                      <span className={currentTheme.text}>
                        {isWallpaperEnabled ? 'Убрать фон' : 'Установить фон'}
                      </span>
                    </button>
                  </li>
                  <div className={`h-[1px] my-2 ${currentTheme.borderColor}`}></div>
                  <li>
                    <button className={`w-full flex items-center gap-3 px-4 py-3 transition ${currentTheme.menuItemHover}`}>
                      <Eraser size={18} className="text-gray-500" />
                      <span className={currentTheme.text}>Очистить историю</span>
                    </button>
                  </li>
                  <li>
                    <button className={`w-full flex items-center gap-3 px-4 py-3 transition ${currentTheme.menuItemHover}`}>
                      <Trash2 size={18} className="text-red-500" />
                      <span className="text-red-500 font-medium">Удалить чат</span>
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Область сообщений */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar relative z-10">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'own' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] px-4 py-2 rounded-2xl shadow-sm relative ${
              msg.sender === 'own'
                ? `${currentTheme.msgOwn} rounded-br-none`
                : `${currentTheme.msgOther} rounded-bl-none border ${currentTheme.borderColor}`
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              <span className={`text-[10px] block text-right mt-1 ${msg.sender === 'own' ? 'text-blue-200' : 'opacity-50'}`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Поле ввода */}
      <div className={`p-4 border-t ${currentTheme.borderColor} ${currentTheme.sidebarBg} relative z-10`}>
        <div className={`flex items-end gap-2 p-2 rounded-2xl ${currentTheme.inputBg} ${currentTheme.borderColor} border focus-within:ring-2 focus-within:ring-blue-500/50 transition-all`}>
          <button className={`p-2 transition ${currentTheme.textMuted} hover:text-blue-500`}><Paperclip size={20} /></button>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Написать сообщение..."
            rows="1"
            className={`flex-1 bg-transparent outline-none resize-none max-h-32 py-2 text-sm ${currentTheme.text} placeholder-gray-400`}
            style={{ minHeight: '40px' }}
          />
          <button className={`p-2 transition ${currentTheme.textMuted} hover:text-yellow-500`}><Smile size={20} /></button>
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className={`p-2 rounded-xl transition-all ${
              input.trim()
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>

      {/* Модальное окно профиля */}
      {isProfileOpen && <UserProfileModal chat={chat} onClose={() => setIsProfileOpen(false)} />}
    </div>
  );
};

export default ChatWindow;