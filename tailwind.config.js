/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./*.{js,ts,jsx,tsx}"
    ],
    theme: {
        extend: {
            colors: {
                luxury: '#ea580c',
            },
            fontFamily: {
                sans: ['"IBM Plex Sans Arabic"', 'ui-sans-serif', 'system-ui'],
            }
        },
    },
    plugins: [],
}
