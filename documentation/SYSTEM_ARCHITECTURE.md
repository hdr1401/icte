# System Architecture

React/Vite frontend communicates with a FastAPI REST API. The API applies authentication, role-based authorization, consent checks, and audit logging before accessing PostgreSQL. Medical files belong in private object storage with short-lived authorized access links. Secrets are supplied through a secret manager or environment variables.

Production deployment requires threat modelling, security review, monitoring, backup/restore testing, and compliance assessment.
