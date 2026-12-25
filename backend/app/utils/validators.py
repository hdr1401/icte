import re

def is_e164(phone: str) -> bool:
    return bool(re.fullmatch(r"\+[1-9]\d{7,14}", phone))
