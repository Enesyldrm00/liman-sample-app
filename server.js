// A tiny HTTP server that follows Liman's app contract (Liman ROADMAP section 3).
import http from "node:http";

// Bumped by hand in each commit, so the live response shows which commit is running.
const RELEASE = "crash";
const port = Number(process.env.PORT ?? 3000);

function burnCpu(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    // busy loop
  }
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (url.pathname === "/healthz") {
    res.writeHead(200, { "content-type": "text/plain" }).end("ok\n");
    return;
  }
  if (url.pathname === "/work") {
    const ms = Math.min(Math.max(Number(url.searchParams.get("ms")) || 0, 0), 5_000);
    burnCpu(ms);
    res.writeHead(200, { "content-type": "text/plain" }).end(`worked ${ms} ms\n`);
    return;
  }
  if (url.pathname === "/") {
    res.writeHead(200, { "content-type": "application/json" }).end(
      JSON.stringify({ app: "liman-sample-app", release: RELEASE, version: process.env.APP_VERSION ?? null }) + "\n",
    );
    return;
  }
  res.writeHead(404, { "content-type": "text/plain" }).end("not found\n");
});

// 0.0.0.0, not 127.0.0.1: Liman reaches the app from another container.
console.error("crash: exiting on purpose");
process.exit(1);

server.listen(port, "0.0.0.0", () => console.log(`listening on ${port}, release ${RELEASE}`));

process.on("SIGTERM", () => {
  console.log("SIGTERM, closing");
  server.close(() => process.exit(0));
  server.closeAllConnections?.();
  setTimeout(() => process.exit(0), 20_000).unref();
});
