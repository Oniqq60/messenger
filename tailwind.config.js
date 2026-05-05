/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Твой рекомендованный шрифт
      },
      colors: {
        brand: {
          blue: '#0B3A8D',
          light: '#1F6FE5',
          cyan: '#2EC5CE',
          coral: '#FF5A5F',
        },
        // Нейтральные
        neutral: {
          50: '#F7F9FC',
          100: '#EEF2F7',
          300: '#D0D7E2',
          500: '#8A94A6',
          700: '#4A5568',
          900: '#1A202C',
        },
        dark: {
          bg: '#0F172A',
          surface: '#1E293B',
          border: '#2D3748',
          text: '#E2E8F0',
        }
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(90deg, #0B3A8D 0%, #1F6FE5 40%, #2EC5CE 75%, #FF5A5F 100%)',
        'brand-gradient-hover': 'linear-gradient(90deg, #1F6FE5 0%, #2EC5CE 60%, #FF5A5F 100%)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        'bubble': '16px',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(11, 58, 141, 0.08)',
        'float': '0 10px 30px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}