# Priority Pass × Taxi — MVP

Purpose: **Help travellers know when to leave, book a taxi in one tap, and arrive on time**—while keeping the integration simple, secure, and swappable.

## Architecture Overview — Choices & Rationale
- **Client surfaces:** Priority Pass app, Taxi app, optional web widget.
- **API Gateway / BFF:** One entry point (REST/GraphQL), screen-shaped DTOs, auth & rate limits, request/response schema validation.
- **Journey Orchestrator:** Use-cases: *RecommendPickup*, *GetETA*, *Inventory*, *CreateDeeplink*. Stateless, idempotent, testable.
- **Adapters (ports):** Taxi, Flight, Maps, PP Content with normalized contracts; provider changes don’t affect core logic.
- **Events:** Webhook receiver for `driver_status` and `flight_status`; pushes timeline/notification updates without polling.
- **State:** Short‑TTL **Cache** for ETAs/config; **Data Store** for journeys, consents, configuration.
- **Security:** OIDC with PKCE, token exchange at BFF, least‑privilege scopes, secrets in vault, PII minimised.
- **Observability:** Correlation IDs, structured logs, metrics (conversion, P95 latency, ETA error), traces across BFF → Orchestrator → Adapters.

## Omissions & Trade‑offs (deliberate for MVP)
- **Deeplink booking (not server‑side):** Ships fast, avoids PCI.  
  Trade‑off: less UX control & direct tracking. Mitigation: signed params + callback URL; revisit if data shows drop‑off.
- **Heuristic pickup buffers (not ML):** Simple, explainable.  
  Trade‑off: lower peak accuracy. Mitigation: per‑airport policies, telemetry tuning, alerts for outliers.
- **Single region (not active‑active):** Lower cost/complexity.  
  Trade‑off: DR lag. Mitigation: warm standby + tested restore runbook.
- **Baseline resilience (not full patterns):** Faster build.  
  Trade‑off: occasional transient failures. Mitigation: add retries/backoff, circuit breakers, idempotency as we harden.
- **Prototype FE via CDN (not production toolchain):** Immediate demo value.  
  Trade‑off: Content Security Policy /perf limits. Mitigation: move to Vite + Tailwind/PostCSS for productisation.
- **Offline UX deferred:** Focus on online MVP first.  
  Trade‑off: weaker poor‑network handling. Mitigation: staged offline caching later.

## Shortcuts & How We’ll Address Them
- **Mock adapters → Real clients:** Implement SDK/REST clients, add contract tests and schema validation at BFF.
- **Simple rules → Policy engine:** Per‑airport configurable buffers; telemetry drives adjustments; A/B test thresholds.
- **Light auth → Hardened:** Enforce token exchange, rotate secrets, per‑adapter scopes, audit important calls.
- **Basic reliability → Production‑grade:** Retries with jitter, circuit breakers, idempotency keys, dead‑letter queues.
- **Light observability → SLOs:** RED/USE dashboards, alerts, SLOs (e.g., P95 < 300 ms; webhook success > 99%).

## Layers
- **Applied Layers:** UI ↔ **BFF DTOs** ↔ **Use‑cases (Orchestrator)** ↔ **Ports/Adapters** ↔ **Providers/Data**. Keep boundaries strict and tests at each seam.
