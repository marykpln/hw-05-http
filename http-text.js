import http from "node:http";
import dotenv from "dotenv";
import { URL } from "node:url";

dotenv.config();

const PORT = process.env.PORT || 9000;
const GREETING = process.env.GREETING || "Привет";

const server = http.createServer((req, res) => {
    const fullUrl = new URL(req.url, `http://${req.headers.host}`);
    const name = fullUrl.searchParams.get("name") || "guest";

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<h1>${GREETING}, ${name}!</h1>`);
});

server.listen(PORT, () => {
    console.log(`It works: http://localhost:${PORT}`);
});

