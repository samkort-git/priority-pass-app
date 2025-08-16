# Priority Pass × Global Taxi – Integrated Airport Journey (C4 + Prototype)

## Overview
This repository contains C4 diagrams, a lightweight front‑end prototype (React + Tailwind via CDN), and a concise architecture README for integrating the **Priority Pass** app with a **Global Taxi** app to enhance the airport journey.

### Goals
- Provide a simple, intuitive interface for users to manage airport transportation inside **Priority Pass** and the **Taxi** app.
- Display **estimated arrival times** (driver ETA, journey time) and **recommended pickup/departure times** based on flight details.
- Enable **inventory sharing** (e.g., Taxi app surfaces Priority Pass lounge/content; Priority Pass surfaces Taxi booking).

### Repo Structure
```
.
├── diagrams/
│   ├── C1-context.mmd
│   ├── C2-container.mmd
│   └── C3-component.mmd
├── prototype/
│   ├── index.html
│   ├── app.js
│   └── styles.css
├── NOTES.md
└── LICENSE
```

## Assumptions
- Flight data comes from a provider (e.g., Amadeus/FlightAware). Traffic/ETA from a maps provider (e.g., Google/Here). Identity via OIDC (Auth0/Azure AD B2C).
- We target an **MVP**: calculated pickup recommendations are heuristic (buffer windows configurable), downstream systems mocked.
- Both apps can embed each other’s inventory via **APIs + deeplinks** and optional **web components** for rapid adoption.

## Architecture Overview (C4)
- **C1 – Context**: Shows the Traveller, Priority Pass app, Taxi app, Flight Data, Maps/Traffic, Identity, and Notifications.
- **C2 – Containers** (within “Airport Journey Integration Platform”):
  - **API Gateway / BFF** (GraphQL or REST) – single entry for apps; shapes data for UI.
  - **Orchestrator** – coordinates results from adapters; exposes journeys, pickup recs, inventory sharing.
  - **Adapters** – Taxi, Priority Pass Content, Flight, Maps; normalized interfaces.
  - **Event Bus** – for async webhooks (driver status, flight status).
  - **Cache** – short‑lived ETAs, lounge availability, config.
  - **Data Store** – journey plans, consents, minimal PII.
- **C3 – Components** (inside Orchestrator):
  - **Recommendation Engine** – computes pickup time from flight, journey time, airport SLA/buffers.
  - **ETA Service** – resolves driver ETA + road ETA via Maps + Taxi.
  - **Inventory Sharing Service** – cross‑surface content contracts.
  - **Booking/Deeplink Service** – creates deeplinks or server‑side orders with PCI‑safe hand‑offs.
  - **Webhook Handler** – processes Taxi + Flight events to update timelines/notifications.

### Key Design Choices
- **BFF/API‑Gateway** to keep mobile clients thin and consistent.
- **Adapter pattern** isolates vendor specifics; swap Taxi/Flight providers without breaking core.
- **Event‑driven** updates (driver on route, curbside arrival, flight delay).
- **Config‑driven buffers** per airport/route; simple rules now, ML later.
- **Zero‑trust by default**: token exchange (OAuth 2.0/OIDC), least privilege scopes, PII minimization.

## Diagrams
Mermaid sources are in `diagrams/`. GitHub renders Mermaid in Markdown by default.

- [C1 – Context](./diagrams/C1-context.mmd)
- [C2 – Container](./diagrams/C2-container.mmd)
- [C3 – Component (Orchestrator)](./diagrams/C3-component.mmd)

## Front‑End Prototype
Open `prototype/index.html`. It demonstrates:
- Flight inputs → pickup recommendation (heuristic) + timeline.
- Taxi driver ETA and journey ETA (mock) with status updates.
- **Inventory sharing** widgets (Priority Pass content in Taxi app view, and vice‑versa).

> **Note:** This is an in‑browser mock using React via CDN. Replace the `adapters/*` stubs with real API calls in production.

## Security & Privacy
- **OIDC**: PKCE on mobile; tokens stored securely; token exchange for server calls.
- **PII minimization**: store references and hashed IDs where possible.
- **Secrets**: managed in vault (Key Vault/Secrets Manager); no secrets in clients.
- **Compliance**: GDPR (lawful basis, consent UI for data sharing), audit logs on server side.

## Observability
- **Structured logging** with correlation IDs (journey_id, request_id).
- **Metrics**: time‑to‑pickup accuracy, booking success, lounge widget CTR, app to taxi conversion, SLA adherence.
- **Tracing** across BFF → Orchestrator → Adapters.

## Omissions & Trade‑offs
See `NOTES.md` for shortcuts and how to address them post‑MVP.

## Use of AI Tools
- Used ChatGPT to draft architecture scaffolding, Mermaid diagrams, and a prototype scaffold, then edited for precision and MVP scope.
- Judgment: Kept AI outputs deterministic, added explicit assumptions, and ensured viable hand‑offs to real providers.

## Running Locally
No build step required. Just open `prototype/index.html` in a browser with internet access for CDN scripts.

## License
MIT
