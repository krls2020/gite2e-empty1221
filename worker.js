// Background worker: no web page, no port. Logs one line every 30 seconds.
const INTERVAL_MS = 30_000;

const tick = () => console.log(`worker alive at ${new Date().toISOString()}`);

tick();
const timer = setInterval(tick, INTERVAL_MS);

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    clearInterval(timer);
    process.exit(0);
  });
}
