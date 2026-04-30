.PHONY: help build up down test lint migrate simulate-connectivity resolve-dns

help:
	@echo "Private Link Everywhere - Management Commands"
	@echo "--------------------------------------------"
	@echo "build              : Build all service containers"
	@echo "up                 : Start all services in the background"
	@echo "down               : Stop all services"
	@echo "test               : Run all tests (Unit + Integration)"
	@echo "lint               : Run linting checks"
	@echo "migrate            : Run database migrations"
	@echo "simulate-connectivity : Run private link connectivity simulation"
	@echo "resolve-dns        : Test internal DNS resolution"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

test:
	pytest tests/unit tests/integration
	npm test --prefix apps/web

lint:
	flake8 apps/api core providers
	npm run lint --prefix apps/web

migrate:
	docker-compose exec api alembic upgrade head

simulate-connectivity:
	docker-compose exec api python scripts/simulate/connectivity.py

resolve-dns:
	docker-compose exec api python scripts/simulate/dns_resolve.py --name service-a.internal.enterprise.com
