import { useState } from 'react';
import { X, Image, Video, File, Mic, Phone, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const UserProfileModal = ({ chat, onClose }) => {
  const { currentTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('photos');

  if (!chat) return null;

  // Моковые данные для демонстрации
  const mockPhotos = Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    src: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${chat.id}${i}&backgroundColor=transparent`,
  }));

  const mockVideos = [
    { id: 1, title: 'Video_2024.mp4', size: '12.5 MB', duration: '2:30' },
    { id: 2, title: 'Holiday_01.mp4', size: '45.2 MB', duration: '1:15' },
  ];

  const mockFiles = [
    { id: 1, name: 'Report_Q1.pdf', size: '2.4 MB', date: '04.05.2026' },
    { id: 2, name: 'Design_v2.fig', size: '15.0 MB', date: '03.05.2026' },
    { id: 3, name: 'Contract.docx', size: '0.5 MB', date: '01.05.2026' },
  ];

  const mockVoice = [
    { id: 1, duration: '0:45', date: 'Сегодня' },
    { id: 2, duration: '1:20', date: 'Вчера' },
    { id: 3, duration: '0:15', date: 'Пн' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'photos':
        return (
          <div className="grid grid-cols-3 gap-1 mt-4">
            {mockPhotos.map((photo) => (
              <img 
                key={photo.id} 
                src={photo.src} 
                alt="media" 
                className="w-full h-24 object-cover rounded cursor-pointer hover:opacity-80 transition"
              />
            ))}
          </div>
        );
      case 'videos':
        return (
          <div className="space-y-2 mt-4">
            {mockVideos.map((vid) => (
              <div key={vid.id} className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer group ${currentTheme.hoverBg}`}>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center group-hover:opacity-80 ${currentTheme.inputBg}`}>
                  <Video size={20} className={currentTheme.textMuted} />
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${currentTheme.text}`}>{vid.title}</p>
                  <p className={`text-xs ${currentTheme.textMuted}`}>{vid.size} • {vid.duration}</p>
                </div>
              </div>
            ))}
          </div>
        );
      case 'files':
        return (
          <div className="space-y-2 mt-4">
            {mockFiles.map((file) => (
              <div key={file.id} className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer group ${currentTheme.hoverBg}`}>
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:opacity-80">
                  <File size={20} className="text-blue-400" />
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${currentTheme.text}`}>{file.name}</p>
                  <p className={`text-xs ${currentTheme.textMuted}`}>{file.size} • {file.date}</p>
                </div>
              </div>
            ))}
          </div>
        );
      case 'voice':
        return (
          <div className="space-y-2 mt-4">
            {mockVoice.map((msg) => (
              <div key={msg.id} className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${currentTheme.hoverBg}`}>
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <Mic size={18} />
                </div>
                <div className="flex-1">
                  <div className={`h-1 w-full ${currentTheme.inputBg} rounded-full overflow-hidden`}>
                    <div className="h-full w-1/3 bg-purple-500"></div>
                  </div>
                  <p className={`text-xs ${currentTheme.textMuted} mt-1`}>{msg.date} • {msg.duration}</p>
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  const tabs = [
    { id: 'photos', label: 'Фото', icon: <Image size={16} /> },
    { id: 'videos', label: 'Видео', icon: <Video size={16} /> },
    { id: 'files', label: 'Файлы', icon: <File size={16} /> },
    { id: 'voice', label: 'Голосовые', icon: <Mic size={16} /> },
  ];

  return (
    <div className="absolute inset-0 z-50 flex justify-end animate-fade-in">
      {/* Затемнение фона */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Панель профиля */}
      <div className={`relative w-[400px] h-full shadow-2xl border-l flex flex-col ${currentTheme.menuBg} ${currentTheme.borderColor}`}>
        
        {/* Шапка профиля */}
        <div className={`p-4 flex items-center justify-between border-b ${currentTheme.borderColor}`}>
          <span className={`font-bold text-lg ${currentTheme.text}`}>Профиль</span>
          <button onClick={onClose} className={`p-2 rounded-full ${currentTheme.hoverBg} ${currentTheme.textMuted} hover:text-red-500 transition`}>
            <X size={20} />
          </button>
        </div>

        {/* Информация о пользователе */}
        <div className={`flex flex-col items-center py-6 border-b ${currentTheme.borderColor}`}>
          <img src={chat.avatar} alt={chat.name} className={`w-24 h-24 rounded-full mb-4 border-4 ${currentTheme.menuBg}`} />
          <h2 className={`text-xl font-bold ${currentTheme.text}`}>{chat.name}</h2>
          
          {/* Добавляем ник */}
          {chat.username && (
            <p className={`text-sm font-medium mt-1 ${currentTheme.textMuted}`}>
              {chat.username}
            </p>
          )}
          
          <p className="text-sm text-blue-400 mt-1">
            {chat.online ? 'В сети' : `Был(а) ${chat.lastSeen || 'недавно'}`}
          </p>
          
          <div className="flex gap-4 mt-6">
            <button className={`flex flex-col items-center gap-1 ${currentTheme.textMuted} hover:text-blue-400 transition`}>
              <div className={`w-10 h-10 rounded-full ${currentTheme.inputBg} flex items-center justify-center`}>
                <MessageCircle size={20} />
              </div>
              <span className="text-[10px]">Написать</span>
            </button>
            <button className={`flex flex-col items-center gap-1 ${currentTheme.textMuted} hover:text-green-400 transition`}>
              <div className={`w-10 h-10 rounded-full ${currentTheme.inputBg} flex items-center justify-center`}>
                <Phone size={20} />
              </div>
              <span className="text-[10px]">Позвонить</span>
            </button>
          </div>
        </div>

        {/* Табы контента */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex overflow-x-auto gap-2 pb-4 no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : `${currentTheme.inputBg} ${currentTheme.textMuted} hover:opacity-80`
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Контент таба */}
          <div className="min-h-[200px]">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileModal;