.PHONY: help build up down logs backend-shell frontend-shell migrate test lint clean

help:
	@echo "SRE Portfolio - Available Commands"
	@echo "=================================="
	@echo "make build          - Build Docker images"
	@echo "make up             - Start all services"
	@echo "make down           - Stop all services"
	@echo "make logs           - View service logs"
	@echo "make backend-shell  - Open backend container shell"
	@echo "make frontend-shell - Open frontend container shell"
	@echo "make db-shell       - Open database shell"
	@echo "make migrate        - Run database migrations"
	@echo "make test           - Run tests"
	@echo "make lint           - Run linting"
	@echo "make clean          - Clean up containers and volumes"
	@echo "make install-deps   - Install dependencies locally"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

backend-logs:
	docker-compose logs -f backend

frontend-logs:
	docker-compose logs -f frontend

backend-shell:
	docker-compose exec backend /bin/bash

frontend-shell:
	docker-compose exec frontend /bin/sh

db-shell:
	docker-compose exec db psql -U postgres -d sre_portfolio

migrate:
	docker-compose exec backend python -m alembic upgrade head

test:
	docker-compose exec backend python -m pytest

lint:
	docker-compose exec backend flake8 app/
	docker-compose exec frontend npm run lint

install-deps:
	cd backend && pip install -r requirements.txt
	cd ../frontend && npm install

clean:
	docker-compose down -v
	find . -type d -name __pycache__ -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
	find . -path "*/frontend/node_modules" -type d -exec rm -rf {} +

ps:
	docker-compose ps

restart:
	docker-compose restart

restart-backend:
	docker-compose restart backend

restart-frontend:
	docker-compose restart frontend

status:
	@echo "Checking services..."
	@curl -s http://localhost:8000/api/health | jq '.' || echo "Backend is not responding"
	@echo "Frontend: http://localhost:3000"
