// Избранное всегда будет первым
export const mockChats = [
  {
    id: 'saved', // Особый ID
    name: 'Избранное',
    avatar: 'public/assets/saved.png', // Будет использоваться иконка закладки
    lastMessage: 'Вы можете сохранять здесь важные сообщения и файлы',
    time: 'Всегда',
    unread: 0,
    online: false,
    isSaved: true, // Флаг для особого отображения
    lastSeen: null
  },
  {
    id: 1,
    name: 'Александр Петров',
    username: '@alex_petrov', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=b6e3f4',
    lastMessage: 'Привет! Как дела?',
    time: '10:30',
    unread: 2,
    online: true,
    lastSeen: 'сейчас'
  },
  {
    id: 2,
    name: 'Мария Иванова',
    username: '@maria_ivanova', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria&backgroundColor=ffdfbf',
    lastMessage: 'Договорились, до встречи!',
    time: '09:15',
    unread: 0,
    online: false,
    lastSeen: '2 часа назад'
  },
  {
    id: 3,
    name: 'Рабочий чат',
    username: '@work_chat',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Team&backgroundColor=c0aede',
    lastMessage: 'Отправь файл, пожалуйста',
    time: 'Вчера',
    unread: 5,
    online: true,
    lastSeen: 'сейчас'
  },
  {
    id: 4,
    name: 'Дмитрий Сидоров',
    username: '@dmitry_s',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dmitry&backgroundColor=d1d4f9',
    lastMessage: 'Спасибо большое!',
    time: 'Вчера',
    unread: 0,
    online: false,
    lastSeen: 'вчера в 18:45'
  }
];

// Добавляем сообщения для Избранного
export const mockMessages = {
  'saved': [
    { 
      id: 100, 
      text: 'Добро пожаловать в Избранное! 📌\n\nЗдесь вы можете сохранять:\n• Важные сообщения\n• Файлы и ссылки\n• Заметки для себя\n\nВсё, что вы отправите сюда, видите только вы.', 
      sender: 'system', 
      time: '00:00' 
    }
  ],
  1: [
    { id: 1, text: 'Привет! Как дела?', sender: 'other', time: '10:30' },
    { id: 2, text: 'Привет! Всё отлично, спасибо 😊', sender: 'own', time: '10:31' },
    { id: 3, text: 'Что делаешь вечером?', sender: 'other', time: '10:32' }
  ],
  2: [
    { id: 4, text: 'Встретимся завтра в 15:00?', sender: 'own', time: '09:10' },
    { id: 5, text: 'Договорились, до встречи!', sender: 'other', time: '09:15' }
  ],
  3: [
    { id: 6, text: 'Коллеги, отправьте пожалуйста отчёт до конца дня', sender: 'other', time: 'Вчера' },
    { id: 7, text: 'Отправь файл, пожалуйста', sender: 'other', time: 'Вчера' }
  ],
  4: [
    { id: 8, text: 'Спасибо большое за помощь!', sender: 'other', time: 'Вчера' }
  ]
};