# Taman Alat BMKG

Aplikasi web berbasis Laravel, Inertia.js, dan React untuk informasi serta pengelolaan Taman Alat BMKG.

## Prasyarat

Pastikan perangkat Anda sudah terpasang:

- **PHP** `^8.3`
- **Composer**
- **Node.js** & **npm**
- **Database**: SQLite (default) atau MySQL/MariaDB (misalnya melalui Laragon/XAMPP)
- **Git**

## Cara menjalankan project dari GitHub

1. **Clone repository** ,   
   ```bash
   git clone <URL_REPOSITORY_GITHUB>
   cd taman-alat-BMKG
   ```

2. **Install dependensi PHP (Composer)**
   ```bash
   composer install
   ```

3. **Install dependensi Frontend (npm)**
   ```bash
   npm install
   ```

4. **Buat file `.env`**
   Salin file `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```

5. **Generate Application Key**
   ```bash
   php artisan key:generate
   ```

6. **Konfigurasi Database**
   - **Jika menggunakan SQLite (default di `.env.example`):**
     Pastikan file `database/database.sqlite` tersedia. Jika belum ada, buat file kosong:
     ```bash
     touch database/database.sqlite
     ```
     *(Di PowerShell: `New-Item database/database.sqlite -ItemType File`)*
   - **Jika menggunakan MySQL/MariaDB:**
     Buat database baru (misalnya `taman_alat_bmkg`), lalu sesuaikan konfigurasi di file `.env`:
     ```env
     DB_CONNECTION=mysql
     DB_HOST=127.0.0.1
     DB_PORT=3306
     DB_DATABASE=taman_alat_bmkg
     DB_USERNAME=root
     DB_PASSWORD=
     ```

7. **Jalankan Migrasi dan Seeder Database**
   ```bash
   php artisan migrate --seed
   ```

8. **Buat Symbolic Link Storage**
   ```bash
   php artisan storage:link
   ```

## Menjalankan Aplikasi

Untuk mode development, jalankan:

```bash
composer run dev
```

Atau jalankan secara terpisah di dua terminal:

```bash
# Terminal 1 - Backend Laravel
php artisan serve

# Terminal 2 - Frontend Vite
npm run dev
```

Untuk build asset production:

```bash
npm run build
```

Setelah server berjalan, buka browser dan akses `http://localhost:8000` (atau sesuai `APP_URL` di `.env`).
