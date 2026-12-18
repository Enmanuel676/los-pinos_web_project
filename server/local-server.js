const express = require("express");
const http = require("node:http");
const path = require("node:path");
const { existsSync } = require("node:fs");
const app = require("./app");
const connectDatabase = require("./config/database");

const PORT = process.env.PORT || 3000;
const clientPath = path.join(__dirname, "../client");

async function start() {
    await connectDatabase();
    const server = http.createServer(app);

    if (process.argv.includes("--dev")) {
        const { createServer } = await import("vite");
        const vite = await createServer({
            root: clientPath,
            server: { middlewareMode: true, ws: { server } },
        });
        app.use(vite.middlewares);
    } else {
        const dist = path.join(clientPath, "dist");
        if (!existsSync(path.join(dist, "index.html"))) {
            throw new Error("Ejecuta npm run build antes de iniciar el servidor.");
        }
        app.use(express.static(dist));
        app.get("/{*path}", (req, res) => {
            if (!req.accepts("html") || path.extname(req.path) && !req.path.endsWith(".html")) {
                return res.sendStatus(404);
            }
            res.sendFile(path.join(dist, "index.html"));
        });
    }

    server.listen(PORT, () => console.log(`Los Pinos: http://localhost:${PORT}`));
}

start().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
