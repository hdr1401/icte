def authorize_record_access(*, patient_id: str, hospital_id: str, scope: str) -> None:
    """Enforce current, scoped patient consent before record access."""
    raise NotImplementedError
