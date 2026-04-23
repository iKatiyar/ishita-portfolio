/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        space: {
          bg: '#0a0a0f',
          card: 'rgba(255,255,255,0.04)',
          border: 'rgba(255,255,255,0.08)',
          purple: '#7c3aed',
          'purple-light': '#a855f7',
          blue: '#2563eb',
          cyan: '#06b6d4',
          'cyan-light': '#67e8f9',
          white: '#f1f5f9',
          muted: '#94a3b8',
        },
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'nebula': 'radial-gradient(ellipse at top, rgba(124,58,237,0.15) 0%, transparent 60%), radial-gradient(ellipse at bottom right, rgba(6,182,212,0.1) 0%, transparent 60%)',
      },
      boxShadow: {
        'glow-purple': '0 0 20px rgba(124,58,237,0.4), 0 0 60px rgba(124,58,237,0.1)',
        'glow-cyan': '0 0 20px rgba(6,182,212,0.4), 0 0 60px rgba(6,182,212,0.1)',
        'glow-blue': '0 0 20px rgba(37,99,235,0.4), 0 0 60px rgba(37,99,235,0.1)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
};
