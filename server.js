// Optional local preview server. The HTML files also work directly in a browser.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg'
};
const pages = new Set(['#.html', 'technology.html', 'lineup.html', 'roadmap.html', 'styles.css', 'script.js']);
http.createServer((req, res) => {
  let name;
  try {
    name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/^\/+/, '') || '#.html';
  } catch {
    res.writeHead(400).end();
    return;
  }
  const file = path.resolve(root, name);
  const allowed = pages.has(name) || (name.startsWith('assets/') && file.startsWith(path.join(root, 'assets') + path.sep));
  const type = types[path.extname(file).toLowerCase()];
  if (!allowed || !type) { res.writeHead(404).end('Not found'); return; }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': type });
    res.end(data);
  });
}).listen(4173, '127.0.0.1', () => console.log('AeroShield preview: http://127.0.0.1:4173'));
