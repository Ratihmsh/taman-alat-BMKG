#!/bin/sh
set -e

# Ensure storage and cache directories are writable
chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache
chmod -R 775 /var/www/html/storage /var/www/html/bootstrap/cache

# Create storage symlink if it does not exist
if [ ! -L /var/www/html/public/storage ]; then
    php artisan storage:link || true
fi

# Cache configuration, routes, and views in production
if [ "$APP_ENV" = "production" ]; then
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
fi

exec "$@"
