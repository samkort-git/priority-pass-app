# Omissions & Trade‑offs

- **Heuristic pickup times**: Uses static buffers (e.g., 2h international, 1h domestic) + mock journey time. Production should use
  - Airport/airline SLAs (bag drop close, security wait data).
  - Real‑time traffic ETAs and time‑of‑day models.
  - User preferences (trusted arrival buffers).
- **No real providers**: Adapters are mocked. Replace with Taxi/Flight/Maps SDKs or REST + OAuth.
- **No payments**: Prototype uses deeplinks for booking; card-on-file stays on Taxi side to avoid PCI in PP surface.
- **Inventory sharing**: Widgets are mocked as JSON contracts. Real version would be signed JWT payloads + URL templates.
- **Auth**: Prototype is unauthenticated. Real flows use OIDC with token exchange and consent-driven data sharing.
- **Reliability**: No retries/circuit breakers here; production adds idempotency keys, backoff, and caching policies.
- **Data**: Only minimal PII in store; demo stores nothing. Production adds retention policies and audit trails.
