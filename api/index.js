import jsonServer from 'json-server';
import path from 'path';
import fs from 'fs';

const server = jsonServer.create();
// IMPORTANT: For Vercel, the db.json must be read from the filesystem correctly
const dbPath = path.join(process.cwd(), 'db.json');
const router = jsonServer.router(dbPath);
const middlewares = jsonServer.defaults();

server.use(middlewares);
// Re-write /api/ to / to match json-server routing
server.use(jsonServer.rewriter({
    '/api/*': '/$1'
}));
server.use(router);

export default server;
