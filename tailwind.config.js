// Serve solo a rigenerare lib/tailwind.css (vedi README)
module.exports = {
  content: ['./index.html', './app.js'],
  safelist: [{ pattern: /^(bg|text|border|border-l)-(red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate)-(300|400|500|600)$/ },
    { pattern: /^(bg|border)-(red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate)-(500|600)\/(20|50)$/ }]
};
