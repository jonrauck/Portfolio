module.exports = {
    content: ['../public/**/*.html', '../public/site.js'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['DM Sans', 'sans-serif'],
                display: ['Plus Jakarta Sans', 'sans-serif'],
            },
            colors: {
                'brand-dark': '#0f172a',
                'brand-accent': '#2563eb',
            },
        },
    },
};
