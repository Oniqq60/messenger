import { useState } from 'react';
import { X, User, Wallet, Users, Phone, Bookmark, Settings, Camera, Bell, Lock, Palette, LogOut, ArrowLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const SettingsMenu = ({ isOpen, onClose, activeSection, setActiveSection }) => {
  const { currentTheme, theme, setTheme } = useTheme();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogout = () => {
    localStorage.removeItem('messenger-token');
    localStorage.removeItem('messenger-user');
    navigate('/');
    onClose();
  };

  const handleBack = () => {
    setActiveSection('main');
  };

  const getTitle = () => {
    switch (activeSection) {
      case 'profile': return 'Профиль';
      case 'wallet': return 'Кошелёк';
      case 'contacts': return 'Контакты';
      case 'calls': return 'Звонки';
      case 'favorites': return 'Избранное';
      case 'appSettings': return 'Настройки';
      default: return 'Настройки';
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex justify-end animate-fade-in">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className={`relative w-[400px] h-full shadow-2xl border-l flex flex-col ${currentTheme.menuBg} ${currentTheme.borderColor}`}>
        <div className={`p-4 border-b ${currentTheme.borderColor} flex items-center justify-between`}>
          <h2 className={`font-bold text-lg ${currentTheme.text}`}>{getTitle()}</h2>
          <button onClick={onClose} className={`${currentTheme.textMuted} hover:text-red-500 transition`}>
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {activeSection === 'main' && <MainMenu currentTheme={currentTheme} setActiveSection={setActiveSection} onLogout={handleLogout} />}
          {activeSection === 'profile' && <ProfileSection currentTheme={currentTheme} onBack={handleBack} />}
          {activeSection === 'wallet' && <WalletSection currentTheme={currentTheme} onBack={handleBack} />}
          {activeSection === 'contacts' && <ContactsSection currentTheme={currentTheme} onBack={handleBack} />}
          {activeSection === 'calls' && <CallsSection currentTheme={currentTheme} onBack={handleBack} />}
          {activeSection === 'favorites' && <FavoritesSection currentTheme={currentTheme} onBack={handleBack} />}
          {activeSection === 'appSettings' && <AppSettingsSection currentTheme={currentTheme} theme={theme} setTheme={setTheme} onBack={handleBack} />}
        </div>
      </div>
    </div>
  );
};

// Главное меню
const MainMenu = ({ currentTheme, setActiveSection, onLogout }) => (
  <div className="p-4 space-y-2">
    <button onClick={() => setActiveSection('profile')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl ${currentTheme.hoverBg} ${currentTheme.text} transition`}>
      <User size={20} className="text-blue-500" />
      <span className="font-medium">Мой профиль</span>
    </button>
    <button onClick={() => setActiveSection('wallet')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl ${currentTheme.hoverBg} ${currentTheme.text} transition`}>
      <Wallet size={20} className="text-green-500" />
      <span className="font-medium">Кошелёк</span>
    </button>
    <button onClick={() => setActiveSection('contacts')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl ${currentTheme.hoverBg} ${currentTheme.text} transition`}>
      <Users size={20} className="text-purple-500" />
      <span className="font-medium">Контакты</span>
    </button>
    <button onClick={() => setActiveSection('calls')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl ${currentTheme.hoverBg} ${currentTheme.text} transition`}>
      <Phone size={20} className="text-orange-500" />
      <span className="font-medium">Звонки</span>
    </button>
    <button onClick={() => setActiveSection('favorites')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl ${currentTheme.hoverBg} ${currentTheme.text} transition`}>
      <Bookmark size={20} className="text-pink-500" />
      <span className="font-medium">Избранное</span>
    </button>
    <button onClick={() => setActiveSection('appSettings')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl ${currentTheme.hoverBg} ${currentTheme.text} transition`}>
      <Settings size={20} className="text-gray-500" />
      <span className="font-medium">Настройки</span>
    </button>
    
    <div className={`pt-4 mt-4 border-t ${currentTheme.borderColor}`}>
      <button onClick={onLogout} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 transition`}>
        <LogOut size={20} />
        <span className="font-medium">Выйти</span>
      </button>
    </div>
  </div>
);

// Секция профиля
const ProfileSection = ({ currentTheme, onBack }) => {
  const [name, setName] = useState('Артём');
  const [username, setUsername] = useState('@artem_messenger');
  const [bio, setBio] = useState('');

  return (
    <div className="p-6 space-y-6">
      <button onClick={onBack} className={`flex items-center gap-2 ${currentTheme.textMuted} hover:${currentTheme.text} transition mb-4`}>
        <ArrowLeft size={20} />
        <span>Назад</span>
      </button>
      
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold mb-4">
          A
        </div>
        <button className={`px-4 py-2 rounded-lg ${currentTheme.inputBg} ${currentTheme.text} text-sm font-medium flex items-center gap-2`}>
          <Camera size={16} />
          Изменить фото
        </button>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className={`block text-sm font-medium ${currentTheme.textMuted} mb-2`}>Имя</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={`w-full px-4 py-3 rounded-xl ${currentTheme.inputBg} ${currentTheme.text} ${currentTheme.borderColor} border outline-none focus:ring-2 focus:ring-blue-500`} />
        </div>
        <div>
          <label className={`block text-sm font-medium ${currentTheme.textMuted} mb-2`}>Имя пользователя</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className={`w-full px-4 py-3 rounded-xl ${currentTheme.inputBg} ${currentTheme.text} ${currentTheme.borderColor} border outline-none focus:ring-2 focus:ring-blue-500`} />
        </div>
        <div>
          <label className={`block text-sm font-medium ${currentTheme.textMuted} mb-2`}>О себе</label>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows="3" className={`w-full px-4 py-3 rounded-xl ${currentTheme.inputBg} ${currentTheme.text} ${currentTheme.borderColor} border outline-none focus:ring-2 focus:ring-blue-500 resize-none`} />
        </div>
      </div>
      
      <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition">
        Сохранить изменения
      </button>
    </div>
  );
};

// Секция кошелька
const WalletSection = ({ currentTheme, onBack }) => (
  <div className="p-6 space-y-6">
    <button onClick={onBack} className={`flex items-center gap-2 ${currentTheme.textMuted} hover:${currentTheme.text} transition mb-4`}>
      <ArrowLeft size={20} />
      <span>Назад</span>
    </button>
    <div className={`p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white`}>
      <p className="text-sm opacity-80 mb-1">Баланс</p>
      <p className="text-4xl font-bold mb-4">₽ 12 450.00</p>
      <div className="flex gap-3">
        <button className="flex-1 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition">Пополнить</button>
        <button className="flex-1 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition">Перевести</button>
      </div>
    </div>
  </div>
);

// Секция контактов
const ContactsSection = ({ currentTheme, onBack }) => (
  <div className="p-6 space-y-4">
    <button onClick={onBack} className={`flex items-center gap-2 ${currentTheme.textMuted} hover:${currentTheme.text} transition mb-4`}>
      <ArrowLeft size={20} />
      <span>Назад</span>
    </button>
    <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition flex items-center justify-center gap-2">
      <Users size={18} />
      Добавить контакт
    </button>
    <div className={`px-4 py-3 rounded-xl ${currentTheme.inputBg}`}>
      <input type="text" placeholder="Поиск контактов..." className={`w-full bg-transparent outline-none ${currentTheme.text}`} />
    </div>
  </div>
);

// Секция звонков
const CallsSection = ({ currentTheme, onBack }) => (
  <div className="p-6 space-y-4">
    <button onClick={onBack} className={`flex items-center gap-2 ${currentTheme.textMuted} hover:${currentTheme.text} transition mb-4`}>
      <ArrowLeft size={20} />
      <span>Назад</span>
    </button>
    <div className="flex gap-2">
      <button className="flex-1 py-2 bg-blue-600 text-white rounded-xl font-medium">Все</button>
      <button className={`flex-1 py-2 ${currentTheme.inputBg} ${currentTheme.text} rounded-xl font-medium`}>Пропущенные</button>
    </div>
  </div>
);

// Секция избранного
const FavoritesSection = ({ currentTheme, onBack }) => (
  <div className="p-6 space-y-4">
    <button onClick={onBack} className={`flex items-center gap-2 ${currentTheme.textMuted} hover:${currentTheme.text} transition mb-4`}>
      <ArrowLeft size={20} />
      <span>Назад</span>
    </button>
    <p className={`${currentTheme.textMuted} text-sm`}>Сохранённые сообщения и файлы</p>
  </div>
);

// Секция настроек приложения
const AppSettingsSection = ({ currentTheme, theme, setTheme, onBack }) => (
  <div className="p-6 space-y-6">
    <button onClick={onBack} className={`flex items-center gap-2 ${currentTheme.textMuted} hover:${currentTheme.text} transition mb-4`}>
      <ArrowLeft size={20} />
      <span>Назад</span>
    </button>

    <div>
      <h3 className={`font-semibold ${currentTheme.text} mb-4 flex items-center gap-2`}>
        <Palette size={18} />
        Тема оформления
      </h3>
      <div className="flex gap-2">
        {['light', 'dark', 'purple'].map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            className={`flex-1 py-3 rounded-xl font-medium transition ${
              theme === t ? 'bg-blue-600 text-white' : `${currentTheme.inputBg} ${currentTheme.text}`
            }`}
          >
            {t === 'light' ? '☀️' : t === 'dark' ? '🌙' : '💜'}
          </button>
        ))}
      </div>
    </div>

    <div className={`border-t ${currentTheme.borderColor} pt-6 space-y-4`}>
      <h3 className={`font-semibold ${currentTheme.text} flex items-center gap-2`}>
        <Bell size={18} />
        Уведомления
      </h3>
      <div className="flex items-center justify-between">
        <span className={currentTheme.text}>Звуковые уведомления</span>
        <button className="w-12 h-6 rounded-full bg-blue-600 transition">
          <div className="w-5 h-5 bg-white rounded-full transform translate-x-6 transition" />
        </button>
      </div>
    </div>

    <div className={`border-t ${currentTheme.borderColor} pt-6`}>
      <button onClick={onLogout} className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-red-500 ${currentTheme.hoverBg}`}>
        <LogOut size={18} />
        Выйти из аккаунта
      </button>
    </div>
  </div>
);

export default SettingsMenu;