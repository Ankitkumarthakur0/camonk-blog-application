import express from 'express';
import jsonServer from 'json-server';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Setup JSON-Server components (v0.17.4 stable)
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

// API routes prefix
app.use('/api', middlewares);
app.use('/api', router);

// Serve static files from 'dist'
app.use(express.static(path.join(__dirname, 'dist')));

// SPA Fallback - Use the new /:any* syntax for Express 5 compatibility
app.get('/:any*', (req, res, next) => {
    if (req.url.startsWith('/api')) return next();
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
