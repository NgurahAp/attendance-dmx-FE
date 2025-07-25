export default {
    content: [
        './pages/**/*.vue',
        './components/**/*.vue',
        './layouts/**/*.vue',
        './app.vue',
    ],
    theme: {
        extend: {
            colors: {
                gray: {
                    25: '#FAFAFA',
                    50: '#F5F5F5',
                    75: '#F5F7FB',
                    100: '#D9DFE3',
                    200: '#B6BBC4',
                    300: '#878E9B',
                    400: '#888A8F',
                },
                purple: '#9052CE',
                teal: '#2DAA9E',
                red: '#E95C5C',
                black: '#2D2D2D',
                blue: '#316EE6',
                green: '#48A855',
                orange: '#FA9B60',
            },
            fontFamily: {
                sans: ['Radio Canada', 'sans-serif']
            },
            fontSize: {
                '4': '4px',
                '8': '8px',
                '10': '10px',
                '12': '12px',
                '14': '14px',
                '16': '16px',
                '18': '18px',
                '24': '24px',
                '32': '32px'
            }
        },
    },
    plugins: [],
}
