# Project 1 – CI/CD Ready App (Docker + Nginx + Compose)

## Overview
A mini production-style setup:
- Frontend (static site)
- Backend (Node.js API)
- Nginx reverse proxy routes:
  - `/` → frontend
  - `/api/*` → backend

## Why this matters (DevOps)
- Containerization ensures consistent builds and deployments
- Reverse proxy provides a single entry point
- Compose orchestrates multi-service application
- Restart policies improve reliability

## Run locally
```bash
docker compose up -d --build
Test
	•	http://localhost
	•	http://localhost/api/health
