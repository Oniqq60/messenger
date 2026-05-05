import { X, Users, Megaphone, Send } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const CreationModal = ({ type, onClose, onCreate }) => {
  const { currentTheme } = useTheme();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    // Формируем новый чат в зависимости от типа
    const newItem = {
      id: Date.now(), // Уникальный ID
      name: name,
      time: 'Только что',
      lastMessage: type === 'private' ? 'Новый чат' : `Создано: ${type === 'channel' ? 'Канал' : 'Группа'}`,
      unread: 0,
      online: false,
      avatar: type === 'channel' 
        ? 'https://api.dicebear.com/7.x/identicon/svg?seed=' + name 
        : 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + name,
      isChannel: type === 'channel',
      isGroup: type === 'group',
      isSaved: false
    };

    onCreate(newItem);
    onClose();
  };

  const titles = {
    channel: 'Создать канал',
    group: 'Создать группу',
    private: 'Новое сообщение'
  };

  const placeholders = {
    channel: 'Название канала',
    group: 'Название группы',
    private: 'Поиск по контактам...'
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center animate-fade-in">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className={`relative w-[400px] rounded-2xl shadow-2xl overflow-hidden border ${currentTheme.borderColor} ${currentTheme.menuBg}`}>
        <div className={`p-4 border-b ${currentTheme.borderColor} flex items-center justify-between`}>
          <h3 className={`font-bold text-lg ${currentTheme.text}`}>{titles[type]}</h3>
          <button onClick={onClose} className={`${currentTheme.textMuted} hover:text-red-500 transition`}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {type === 'private' ? (
            // Форма для личного сообщения
            <div className="space-y-2">
              <input 
                type="text" 
                placeholder={placeholders[type]} 
                className={`w-full px-4 py-3 rounded-xl outline-none border ${currentTheme.borderColor} ${currentTheme.inputBg} ${currentTheme.text}`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <p className={`text-xs ${currentTheme.textMuted}`}>Начните вводить имя контакта</p>
            </div>
          ) : (
            // Форма для Группы или Канала
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder={placeholders[type]} 
                className={`w-full px-4 py-3 rounded-xl outline-none border ${currentTheme.borderColor} ${currentTheme.inputBg} ${currentTheme.text}`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <textarea 
                placeholder="Описание (необязательно)" 
                rows="3"
                className={`w-full px-4 py-3 rounded-xl outline-none border ${currentTheme.borderColor} ${currentTheme.inputBg} ${currentTheme.text} resize-none`}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              {type === 'group' && (
                 <button type="button" className={`flex items-center gap-2 text-sm ${currentTheme.textMuted} hover:text-blue-500 transition`}>
                   <Users size={16} />
                   <span>Добавить участников</span>
                 </button>
              )}
            </div>
          )}

          <button 
            type="submit" 
            className={`w-full py-3 rounded-xl font-medium text-white transition shadow-md flex items-center justify-center gap-2 ${type === 'channel' ? 'bg-blue-500 hover:bg-blue-600' : type === 'group' ? 'bg-green-500 hover:bg-green-600' : 'bg-purple-500 hover:bg-purple-600'}`}
          >
            {type === 'channel' ? <Megaphone size={18} /> : type === 'group' ? <Users size={18} /> : <Send size={18} />}
            Создать
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreationModal;