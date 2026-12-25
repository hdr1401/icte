# Software Requirements Specification

## Actors
- Patient: reviews records and controls access.
- Hospital staff: manages records within an approved hospital.
- Platform administrator: approves hospitals and oversees platform operations.

## Core requirements
1. Patient registration with verified mobile number and platform-generated Patient ID.
2. Hospital registration followed by administrator approval.
3. Hospital search reveals only minimum identifying information.
4. Medical-history access requires OTP verification and explicit, scoped patient consent.
5. All access to sensitive records is auditable and revocable where applicable.
6. Patients can view and download records and manage consent.

## Non-functional requirements
Encryption in transit and at rest, least-privilege access, rate limiting, backups, retention controls, monitoring, and tested recovery procedures.
