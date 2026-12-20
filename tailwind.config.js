export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      forest: { 50:'#eff7f3',100:'#dceee4',200:'#b9dcc9',300:'#8ac3a6',400:'#5aa581',500:'#3a8764',600:'#296c50',700:'#205741',800:'#1a4636',900:'#122f25',950:'#0b1f19' },
      sand:   { 50:'#fbf8f4',100:'#f5efe7',200:'#ebe0cf',300:'#dccaa9',400:'#c9ad7d',500:'#b8945a' },
      accent: { 50:'#fff8ed',100:'#ffefd4',200:'#ffdba8',300:'#ffc170',400:'#f59e3a',500:'#e07f1f',600:'#c46214',700:'#a34914',800:'#843b17',900:'#6c3216' },
      charcoal: '#1f2a26', snow: '#fafaf7',
    },
    fontFamily: { display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'], sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'] },
    boxShadow: { soft: '0 8px 30px -12px rgba(18, 47, 37, 0.18)' },
  } },
  plugins: [],
};
