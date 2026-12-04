<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product View</title>
    <link rel="stylesheet" href="/course-app.css">
</head>
<body>
    <main id="course-app" data-view="index">
    <h1>Products</h1>

    <a href="{{ route('products.create') }}">Add Product</a>
    </main>
    <script defer src="/course-app.js"></script>
</body>
</html>
