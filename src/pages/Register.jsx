import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Register = () => {
  const { currentTheme } = useTheme();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Здесь будет запрос к твоему backend API
    console.log('Регистрация:', username, email, password);
    
    // Имитация успешной регистрации -> переход в чат
    navigate('/chat'); 
  };

  return (
    <div className={`h-screen flex items-center justify-center ${currentTheme.bg}`}>
      <div className={`w-full max-w-md p-8 rounded-xl shadow-lg ${currentTheme.secondaryBg} ${currentTheme.border} border`}>
        <h2 className={`text-2xl font-bold mb-6 text-center ${currentTheme.text}`}>
          Регистрация
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={`block text-sm font-medium mb-1 ${currentTheme.textMuted}`}>Имя</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border ${currentTheme.border} ${currentTheme.inputBg} ${currentTheme.text} outline-none focus:ring-2 focus:ring-opacity-50`}
              placeholder="Ваше имя"
              required
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${currentTheme.textMuted}`}>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border ${currentTheme.border} ${currentTheme.inputBg} ${currentTheme.text} outline-none focus:ring-2 focus:ring-opacity-50`}
              placeholder="example@mail.com"
              required
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${currentTheme.textMuted}`}>Пароль</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border ${currentTheme.border} ${currentTheme.inputBg} ${currentTheme.text} outline-none focus:ring-2 focus:ring-opacity-50`}
              placeholder="••••••••"
              required
            />
          </div>

          <button 
            type="submit" 
            className={`w-full py-2 px-4 rounded-lg font-medium text-white ${currentTheme.accentBg} hover:opacity-90 transition`}
          >
            Создать аккаунт
          </button>
        </form>

        <div className={`mt-4 text-center text-sm ${currentTheme.textMuted}`}>
          Уже есть аккаунт?{' '}
          <Link to="/" className={`font-semibold ${currentTheme.accent} hover:underline`}>
            Войти
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;