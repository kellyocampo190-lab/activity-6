export function productRepository(pool) {
    return { async list() {
        const result = await pool.query('SELECT id, created_at FROM products ORDER BY id');
        return result.rows;
    }};
}
