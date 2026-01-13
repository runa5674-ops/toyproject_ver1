/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 핑크 테마 커스텀 컬러
        theme: {
          bg: '#FFF5F7',      // 아주 연한 핑크 배경
          card: '#FFFFFF',    // 카드 배경
          main: '#FB7185',    // 메인 핑크 (Rose 400)
          dark: '#BE123C',    // 진한 핑크 (Rose 700)
          text: '#4A4A4A',    // 기본 텍스트
          mute: '#9CA3AF',    // 연한 텍스트
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(251, 113, 133, 0.1)',
        'glow': '0 0 15px rgba(251, 113, 133, 0.3)',
      }
    },
  },
  plugins: [],
}

