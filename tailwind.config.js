// Serve solo a rigenerare lib/tailwind.css (vedi README)
module.exports = {
  theme: { extend: { colors: {
    slate: { 50: '#faf9f5', 100: '#f3f2ec', 200: '#e2e0d8', 300: '#c6c4bb', 400: '#a19f96', 500: '#7b7971', 600: '#55534d', 700: '#3b3a36', 800: '#2a2927', 900: '#1c1b1a', 950: '#121211' },
    indigo: { 200: '#ffec99', 300: '#ffe26b', 400: '#ffd83a', 500: '#ffdb33', 600: '#ffcf00', 700: '#d9ae00', 800: '#7a6300', 900: '#4a3d05', 950: '#2b2408' }
  } } },
  content: ['./index.html', './app.js'],
  safelist: [{ pattern: /^(bg|text|border|border-l)-(red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate)-(300|400|500|600)$/ },
    { pattern: /^(bg|border)-(red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate)-(500|600)\/(20|50)$/ }]
};
