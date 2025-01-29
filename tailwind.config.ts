import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        Exo2: 'Exo2',
        BakbakOne: 'BakbakOne',
      },
      screens: {
        xll: '1760px',
        '3xl': '1920px',
        '4xl': '2100px',
      },
      animation: {
        opacity: 'opacity .3s ease-out forwards',
        scale: 'scale .3s ease-out forwards',
        float: 'float 3s ease-in-out infinite',
        roadmap: 'roadmap 0.9s ease-in-out forwards',
        'opacity-move-top': 'opacityAndMoveTop .5s ease-out forwards',
        'opacity-move-bottom': 'opacityAndMoveBottom .5s ease-out forwards',
        'opacity-move-left': 'opacityAndMoveLeft .5s ease-out forwards',
        'opacity-move-right': 'opacityAndMoveRight .5s ease-out forwards',
        'opacity-move-left-full':
          'opacityAndMoveLeftFull .5s ease-out forwards',
        'opacity-move-right-full':
          'opacityAndMoveRightFull .5s ease-out forwards',

        'mission-left': 'mission-left 15s linear infinite',
        'mission-right': 'mission-right 10s linear infinite',
        line: 'line linear both',
        'spin-border': 'spin-border 4s linear infinite',
        'spin-border-reverse': 'spin-border-reverse 4s linear infinite',
      },
      keyframes: {
        opacity: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        scale: {
          '0%': { opacity: '0', transform: 'scale(0)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(20px)' },
          '50%': { transform: 'translateY(60px)' },
        },
        roadmap: {
          '0%': { width: '0' },
          '33%': { width: '478px' },
          '66%': { width: '956px' },
          '100%': { width: '1600px' },
        },
        opacityAndMoveTop: {
          '0%': { opacity: '0', transform: 'translateY(-20%)' },
          '40%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        opacityAndMoveBottom: {
          '0%': { opacity: '0', transform: 'translateY(20%)' },
          '40%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        opacityAndMoveLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20%)' },
          '40%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        opacityAndMoveRight: {
          '0%': { opacity: '0', transform: 'translateX(20%)' },
          '40%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        opacityAndMoveLeftFull: {
          '0%': { opacity: '0', transform: 'translateX(100vw)' },
          '40%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        opacityAndMoveRightFull: {
          '0%': { opacity: '0', transform: 'translateX(-100vw)' },
          '40%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'mission-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        'mission-right': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        line: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'spin-border': {
          '0%': {
            right: '95%',
            top: '-50%',
            transform: 'rotate(0)',
            transformOrigin: 'right center',
          },
          '45%': {
            right: '5%',
            top: '-50%',
            transform: 'rotate(0)',
            transformOrigin: 'right center',
          },
          '50%': {
            right: '5%',
            top: '50%',
            transform: 'rotate(180deg)',
            transformOrigin: 'right center',
          },
          '95%': {
            right: '95%',
            top: '50%',
            transform: 'rotate(180deg)',
            transformOrigin: 'right center',
          },
          '100%': {
            right: '95%',
            top: '-50%',
            transform: 'rotate(360deg)',
            transformOrigin: 'right center',
          },
        },
        'spin-border-reverse': {
          '0%': {
            right: '5%',
            top: '50%',
            transform: 'rotate(-180deg)',
            transformOrigin: 'right center',
          },
          '45%': {
            right: '95%',
            top: '50%',
            transform: 'rotate(-180deg)',
            transformOrigin: 'right center',
          },
          '50%': {
            right: '95%',
            top: '-50%',
            transform: 'rotate(0deg)',
            transformOrigin: 'right center',
          },
          '95%': {
            right: '5%',
            top: '-50%',
            transform: 'rotate(0deg)',
            transformOrigin: 'right center',
          },
          '100%': {
            right: '5%',
            top: '50%',
            transform: 'rotate(180deg)',
            transformOrigin: 'right center',
          },
        },
      },
      colors: {
        primary: '#0D0C00',
        // secondary: '#666',
        // tertiary: '#999',
        yellow: '#FFDA00',
      },
    },
  },
  plugins: [],
}
export default config
