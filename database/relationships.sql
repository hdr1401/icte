-- Relationships are defined in schema.sql; extend this file for future constraints and indexes.
CREATE INDEX IF NOT EXISTS idx_consent_patient_hospital ON consent_grants(patient_id, hospital_id);
CREATE INDEX IF NOT EXISTS idx_audit_resource ON audit_logs(resource_type, resource_id, occurred_at DESC);
