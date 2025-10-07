# Docker Build & Deploy Guide

## Bước 1: Login Docker Hub

```bash
docker login
```

Nhập username: `Ngh1az` và password

## Bước 2: Build Docker Image

```bash
docker build -t ngh1az/portfolio-inertia:latest .
```

## Bước 3: Test image locally

```bash
docker run -d -p 8000:80 ngh1az/portfolio-inertia:latest
```

Kiểm tra: http://localhost:8000

## Bước 4: Push lên Docker Hub

```bash
docker push ngh1az/portfolio-inertia:latest
```

## Bước 5: Sử dụng image

Người khác có thể pull và chạy:

```bash
docker pull ngh1az/portfolio-inertia:latest
docker run -d -p 8000:80 ngh1az/portfolio-inertia:latest
```

## Script tự động (Windows)

```bash
docker-build.bat
```

## Script tự động (Linux/Mac)

```bash
chmod +x docker-build.sh
./docker-build.sh
```

## Docker Compose (optional)

```bash
docker-compose up -d
```

## Lệnh hữu ích

Stop container:

```bash
docker stop <container_id>
```

Remove container:

```bash
docker rm <container_id>
```

Remove image:

```bash
docker rmi ngh1az/portfolio-inertia:latest
```

View logs:

```bash
docker logs <container_id>
```

List containers:

```bash
docker ps -a
```

List images:

```bash
docker images
```
