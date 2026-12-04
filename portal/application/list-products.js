import { productFromRow } from '../domain/product.js';
export const listProducts = repository => async () => (await repository.list()).map(productFromRow);
