# activity-6 course application

Use PHP 7.4 with PDO PostgreSQL, Composer 2, Node.js 22 and PostgreSQL. Create the database `products`, copy `.env.example` to `.env`, and set both the Laravel DB fields and `DATABASE_URL` for that database.

1. Run `composer install`, `php artisan key:generate` and `php artisan migrate`.
2. Run `npm ci --prefix portal` and `npm run build --prefix portal`.
3. Start `php artisan serve --host=127.0.0.1 --port=18861` and `npm start --prefix portal` in separate terminals.
4. Open http://127.0.0.1:18761/products.

React supplies the interface. Express exposes application use cases, the PostgreSQL adapter uses parameterized SQL, and Laravel retains the course migration and Blade routes.
