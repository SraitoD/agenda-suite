#!/bin/bash
set -e

# Variables
APP_NAME="agenda-suite"
COMPOSE_FILE="docker-compose.prod.yml"
ENV_FILE=".env.production"

# Pull latest changes
git pull origin main

# Build and deploy
docker-compose -f $COMPOSE_FILE pull
docker-compose -f $COMPOSE_FILE up -d --build

# Cleanup
docker system prune -f

echo "✅ $APP_NAME deployed successfully"
