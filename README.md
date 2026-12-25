# MediConnect

A centralized hospital and patient health-record management platform.

## Project structure

- `frontend/` — React + Vite portals for patients, hospitals, and platform administrators.
- `backend/` — FastAPI services, authentication, authorization, and APIs.
- `database/` — SQL schema and seed data.
- `documentation/` — requirements, architecture, database, API, and security documentation.
- `deployment/` — Docker and Nginx configuration.

## Security principles

- Patient history access requires verified identity, OTP, and explicit patient consent.
- Hospital accounts require platform-admin approval.
- Use a platform-generated Patient ID; do not use Aadhaar as the primary key.
- Store secrets in environment variables, never commit credentials.

## Status

Initial scaffold. Configure environment variables and review the security documentation before deploying with real patient data.
