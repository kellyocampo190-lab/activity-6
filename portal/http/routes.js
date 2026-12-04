import express from 'express';
import { productRepository } from '../infrastructure/products.js';
import { listProducts } from '../application/list-products.js';
export function routes(pool) {
    const router = express.Router();
    const list = listProducts(productRepository(pool));
    router.get('/products', async (request,response) => response.json(await list()));
    return router;
}
