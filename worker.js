// The app part's one process: logs one line every 30 seconds and serves the
// web page (index.html, styles.css, script.js) over HTTP.
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const INTERVAL_MS = 30_000;
const PORT = Number(process.env.PORT) || 3000;

const FILES = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
  '/script.js': ['script.js', 'text/javascript; charset=utf-8'],
};

const tick = () => console.log(`worker alive at ${new Date().toISOString()}`);

tick();
const timer = setInterval(tick, INTERVAL_MS);

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const entry = FILES[pathname];
  if (!entry || (req.method !== 'GET' && req.method !== 'HEAD')) {
    res.writeHead(entry ? 405 : 404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(entry ? 'Method not allowed' : 'Not found');
    return;
  }
  try {
    const body = await fs.readFile(path.join(__dirname, entry[0]));
    res.writeHead(200, { 'Content-Type': entry[1], 'Content-Length': body.length });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch (err) {
    console.error(`could not read ${entry[0]}: ${err.message}`);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal server error');
  }
});

server.listen(PORT, () => console.log(`serving the web page on port ${PORT}`));

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    clearInterval(timer);
    server.close(() => process.exit(0));
  });
}
