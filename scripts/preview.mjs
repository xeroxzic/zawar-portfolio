import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, relative, resolve, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const output = fileURLToPath(new URL("../dist/", import.meta.url));
const host = "127.0.0.1";
const port = Number(process.env.PORTFOLIO_PREVIEW_PORT ?? 4173);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".pdf": "application/pdf",
};
const notFound = await readFile(join(output, "404.html"));

createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let file;
  try {
    const url = new URL(request.url ?? "/", `http://${host}:${port}`);
    file = resolve(output, "." + decodeURIComponent(url.pathname));
  } catch {
    response.writeHead(400).end("Invalid URL");
    return;
  }

  const fromOutput = relative(output, file);
  if (fromOutput.startsWith("..") || isAbsolute(fromOutput)) {
    response.writeHead(403).end("Access denied");
    return;
  }

  try {
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
    const body = await readFile(file);
    response.writeHead(200, { "Content-Type": mime[extname(file)] ?? "application/octet-stream" });
    response.end(request.method === "HEAD" ? undefined : body);
  } catch {
    response.writeHead(404, { "Content-Type": mime[".html"] });
    response.end(request.method === "HEAD" ? undefined : notFound);
  }
}).listen(port, host, () => console.log(`Portfolio preview: http://${host}:${port}/`));
