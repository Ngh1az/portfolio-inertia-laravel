#!/bin/bash

echo "Building Docker image..."
docker build -t ngh1az/portfolio-inertia:latest .

echo "Pushing to Docker Hub..."
docker push ngh1az/portfolio-inertia:latest

echo "Done!"
echo "Run: docker pull ngh1az/portfolio-inertia:latest"
