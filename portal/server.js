import express from 'express';
import pg from 'pg';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { routes } from './http/routes.js';

const app = express();
const database = new pg.Pool({connectionString: process.env.DATABASE_URL});
app.use('/api', express.json({limit:'48kb'}), routes(database));
app.use('/api', (request, response) => response.status(404).json({message:'Resource not found.'}));
app.use('/api', (error, request, response, next) => {
    const status = error.status || 500;
    response.status(status).json({message: status >= 500 ? 'The database request could not be completed.' : error.message});
});
app.use(createProxyMiddleware({target: process.env.BLADE_ORIGIN || 'http://127.0.0.1:18861', changeOrigin:false}));
app.listen(Number(process.env.PORT || 18761),process.env.HOST || '127.0.0.1');
