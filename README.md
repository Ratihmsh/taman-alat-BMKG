# Taman Alat BMKG

Aplikasi web berbasis Laravel, Inertia.js, dan React untuk informasi serta pengelolaan Taman Alat BMKG.

## Dokumentasi

- **Buku Pedoman:** [Lihat Buku Pedoman](https://drive.google.com/file/d/1FJliRUpzcu-DQpu0IZXOAdHyPHHfsP3-/view?usp=sharing)
- **Dokumen Testing:** [Lihat Dokumen Testing](https://docs.google.com/spreadsheets/d/1OpVgmLxfe2rP4mTiB76EAzJcGJBLgzd_/edit?usp=sharing&ouid=101749778169549355083&rtpof=true&sd=true)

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

---

## Menjalankan / Deploy dengan Docker

Jika ingin menjalankan aplikasi menggunakan Docker (tanpa perlu install PHP, Composer, Node.js, dan MySQL secara lokal):

### Prasyarat Docker
- **Docker** & **Docker Compose** (di Windows: gunakan **Docker Desktop** dengan WSL 2 aktif).

### Langkah-langkah

1. **Salin file `.env.docker.example` menjadi `.env`**
   ```bash
   cp .env.docker.example .env
   ```
   *(Di PowerShell: `Copy-Item .env.docker.example .env`)*

2. **Sesuaikan konfigurasi `.env`**
   - Isi `APP_KEY` (generate dengan `php artisan key:generate` atau string base64 32-byte).
   - Isi `DB_PASSWORD` dan `DB_ROOT_PASSWORD` (tidak boleh kosong).
   - Untuk akses lokal (`http://localhost:8000`), pastikan:
     ```env
     APP_URL=http://localhost:8000
     SESSION_DRIVER=file
     CACHE_STORE=file
     SESSION_SECURE_COOKIE=false
     ```
   - Untuk production dengan HTTPS, ubah `APP_URL` ke domain Anda dan `SESSION_SECURE_COOKIE=true`.

3. **Build dan jalankan container**
   ```bash
   docker compose up -d --build
   ```
   Perintah ini akan otomatis menjalankan database MySQL (`taman-alat-db`), migrasi database (`taman-alat-migrate`), dan server aplikasi (`taman-alat-web`).

4. **Jalankan Seeder (untuk data awal)**
   ```bash
   docker compose exec web php artisan db:seed --force
   ```

5. **Akses Aplikasi**
   Buka browser dan akses `http://localhost:8000` (atau sesuai `APP_PORT` di `.env`).

### Perintah Docker yang Sering Digunakan
- **Cek status container:** `docker compose ps`
- **Lihat log aplikasi:** `docker compose logs -f web`
- **Hentikan container (data aman di volume):** `docker compose down`
- **Update setelah ada perubahan kode:** `docker compose up -d --build`
