// Small Node.js web app: answers / with a short plain page on HTTP port 3000.
const http = require('node:http');

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  if (pathname !== '/') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found\n');
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Hello from gite2e-empty1221.\n');
});

server.listen(PORT, () => console.log(`listening on port ${PORT}`));

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
