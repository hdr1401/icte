# Database Design

Core entities: patients, hospitals, users, doctors, medical_records, prescriptions, lab_reports, appointments, consent_grants, and audit_logs. Use UUID internal keys and a separate opaque patient number. Keep ABHA identifiers separate and optional. Avoid storing Aadhaar unless a lawful, necessary, approved workflow requires it.
