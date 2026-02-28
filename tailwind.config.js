/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                terracota: {
                    DEFAULT: '#C0392B',
                    light: '#E74C3C',
                    dark: '#922B21',
                },
                mostaza: {
                    DEFAULT: '#F39C12',
                    light: '#F5B942',
                    dark: '#D68910',
                },
                madera: {
                    DEFAULT: '#4A2C2A',
                    light: '#7D4E4C',
                },
                crema: {
                    DEFAULT: '#FFF8F0',
                    dark: '#F5EADC',
                },
            },
            fontFamily: {
                nunito: ['Nunito', 'sans-serif'],
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
            },
            boxShadow: {
                'soft': '0 4px 20px rgba(0,0,0,0.08)',
                'card': '0 2px 12px rgba(192,57,43,0.12)',
            },
        },
    },
    plugins: [],
}
