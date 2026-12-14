const fs = require('fs');
const path = require('path');
const { greet } = require('./app');

const distDir = path.join(__dirname, '..', 'dist');
fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(
  path.join(distDir, 'index.html'),
  `<!doctype html><html><body><h1>${greet('CI/CD Sandbox')}</h1></body></html>\n`
);
console.log('Build output written to dist/index.html');
