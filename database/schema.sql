-- Initial relational model outline. Review and migrate before production.
CREATE TABLE patients (id UUID PRIMARY KEY, patient_number VARCHAR(32) UNIQUE NOT NULL, full_name TEXT NOT NULL, phone_e164 VARCHAR(20) UNIQUE NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE hospitals (id UUID PRIMARY KEY, name TEXT NOT NULL, registration_number TEXT UNIQUE NOT NULL, approval_status TEXT NOT NULL DEFAULT 'pending', created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE consent_grants (id UUID PRIMARY KEY, patient_id UUID NOT NULL REFERENCES patients(id), hospital_id UUID NOT NULL REFERENCES hospitals(id), scope TEXT NOT NULL, granted_at TIMESTAMPTZ NOT NULL DEFAULT now(), expires_at TIMESTAMPTZ, revoked_at TIMESTAMPTZ);
CREATE TABLE audit_logs (id UUID PRIMARY KEY, actor_id UUID NOT NULL, action TEXT NOT NULL, resource_type TEXT NOT NULL, resource_id UUID NOT NULL, occurred_at TIMESTAMPTZ NOT NULL DEFAULT now());
