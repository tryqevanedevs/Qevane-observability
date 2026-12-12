# Qevane observability

Local metrics scraper, liveness probe, Prometheus configuration and alert rules.

Part of [Qevane Engineering](https://github.com/tryqevanedevs), targeting [@Enter_Elysium](https://x.com/Enter_Elysium).

## Usage

```sh
npm install --ignore-scripts
npm test
QEVANE_API_URL=http://127.0.0.1:8787 node src/probe.js
```

## Trust boundaries

Liveness and upstream HTTP response only, not independent chain authentication or production uptime. Metrics are meaningful only when scraping a real service.

[Design notes](docs/ARCHITECTURE.md) · [Security](SECURITY.md)
