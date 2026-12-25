# Security Policy

- Deny access by default; enforce role and hospital boundaries server-side.
- Require verified patient identity and explicit, scoped consent before disclosing medical history.
- Record immutable-style audit events for reads, writes, exports, and consent changes.
- Encrypt traffic with TLS and sensitive stored data with managed keys.
- Never commit secrets or real patient data.
- Define incident response, retention, deletion, backup, and breach-notification procedures.
- Obtain legal/compliance review for applicable Indian health-data, privacy, and ABDM requirements before production.
