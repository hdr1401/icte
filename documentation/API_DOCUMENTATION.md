# API Documentation

Base path: `/api/v1` (planned).

- `POST /auth/patient/otp` — request patient OTP.
- `POST /auth/patient/verify` — verify OTP and issue session.
- `POST /hospitals/register` — submit hospital registration.
- `GET /patients/search` — minimum-data patient lookup for authorized hospital users.
- `POST /consents` — create scoped patient consent.
- `GET /patients/{id}/records` — retrieve records only after authorization and consent validation.

These endpoints are planning contracts; implement validation, throttling, and authorization before use.
