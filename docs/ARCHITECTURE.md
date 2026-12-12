# Observability

API exports counters at /metrics. Prometheus targets the Compose service named api. Probe checks /healthz. Scrape failure and upstream request failure are separate signals. No SLA or live public status is claimed.
