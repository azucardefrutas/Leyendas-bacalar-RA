/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}", // Esto le dice a Tailwind que busque clases en todos tus componentes de React
    ],
    theme: {
        extend: {
            colors: {
                'bacalar-blue': '#00B4D8', // Azul claro del agua
                'bacalar-dark': '#03045E', // Azul profundo de los cenotes
                'mystic-glow': '#90E0EF'   // Brillo mágico para la RA
            },
            animation: {
                'float': 'float 6s ease-in-out infinite', // Animación fluida tipo Antigravity
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-15px)' },
                }
            }
        },
    },
    plugins: [],
}