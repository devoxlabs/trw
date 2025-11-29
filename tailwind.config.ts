import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Oswald', 'sans-serif'],
                general: ['General Sans', 'sans-serif'],
            },
            colors: {
                trw: {
                    brand: '#ffca00',
                    brand_hover: '#eab308',
                    black: '#050e15',
                    dark: '#050e15',
                    card: '#101010',
                    border: '#ffffff1a',
                    text: '#a3a3a3'
                },
                'trw-brand': '#ffca00',
            },
            backgroundImage: {
                'hero-pattern': "url('/assets/bg-images/hero-bg.avif')",
            },
            animation: {
                'spin-slow': 'spin 20s linear infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                }
            }
        },
    },
    plugins: [],
};
export default config;
