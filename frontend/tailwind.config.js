/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        story: ['"Bubblegum Sans"', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      colors: {
        dream: {
          purple: '#7c3aed',
          pink: '#ec4899',
          blue: '#3b82f6',
          soft: '#c4b5fd',
          deep: '#1a1040',
        },
      },
      animation: {
        twinkle: 'twinkle 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
};
