# Portfolio - Inertia Laravel React

Portfolio landing page được xây dựng với Laravel, Inertia.js và React.

## Yêu cầu hệ thống

- PHP >= 8.2
- Composer
- Node.js >= 18
- NPM hoặc Yarn

## Cài đặt

### 1. Clone repository

```bash
git clone https://github.com/Ngh1az/portfolio-inertia-laravel.git
cd portfolio-inertia-laravel
```

### 2. Cài đặt dependencies

```bash
composer install
npm install
```

### 3. Cấu hình môi trường

```bash
cp .env.example .env
php artisan key:generate
```

### 4. Chạy ứng dụng

Terminal 1 - Vite dev server:

```bash
npm run dev
```

Terminal 2 - Laravel server:

```bash
php artisan serve
```

Truy cập: http://127.0.0.1:8000

## Docker

### Pull từ Docker Hub

```bash
docker pull ngh1az/portfolio-inertia:latest
```

### Chạy container

```bash
docker run -d -p 8000:80 ngh1az/portfolio-inertia:latest
```

Truy cập: http://localhost:8000

### Build Docker image

```bash
docker build -t ngh1az/portfolio-inertia:latest .
```

### Push lên Docker Hub

```bash
docker login
docker push ngh1az/portfolio-inertia:latest
```

