import { useTheme } from '../context/ThemeContext';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, confirmText = "OK", confirmClass = "bg-red-500 hover:bg-red-600" }) => {
  const { currentTheme } = useTheme();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center animate-fade-in">
      {/* Затемнение фона */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Само окно */}
      <div className={`relative w-[300px] p-4 rounded-2xl shadow-2xl border ${currentTheme.borderColor} ${currentTheme.menuBg}`}>
        <h3 className={`text-lg font-bold mb-2 ${currentTheme.text}`}>{title}</h3>
        <p className={`text-sm mb-6 ${currentTheme.textMuted}`}>{message}</p>
        
        <div className="flex justify-end gap-3">
          <button 
            onClick={onClose}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${currentTheme.hoverBg} ${currentTheme.text}`}
          >
            Отмена
          </button>
          <button 
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition ${confirmClass}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;