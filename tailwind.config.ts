import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'], theme: { extend: { colors: { forest: '#173D32', charcoal: '#202A27', ivory: '#F7F6F0', sage: '#A8B9A7', beige: '#E9E5DA' } } }, plugins: [] };
export default config;
