---
title: Splunk
sidebar_label: Splunk
description: Forward DCEF events to Splunk HEC with index routing and field extraction.
---

<p>
  <span className="pill pill--teal">SIEM Integration</span>
  <span className="pill pill--green">Stable · v2.4.1</span>
</p>

# Splunk

Forward normalized DCEF events to Splunk via the HTTP Event Collector (HEC), with per-source index routing and automatic field extraction.

## Overview

The Splunk integration posts events to HEC in JSON format. Each source connector can route to its own index and sourcetype, and DCEF fields are extracted automatically at search time via the included add-on.

## Prerequisites

- Splunk Enterprise 8.2+ or Splunk Cloud with HEC enabled
- An HEC token with access to the target indexes
- Databahn Agent v3.2+ with network access to the HEC endpoint (default port 8088)
- Optional: Databahn Add-on for Splunk installed for CIM field mapping

## Setup Steps

1. **Enable HEC** — In Splunk: Settings → Data Inputs → HTTP Event Collector → Global Settings → Enable.
2. **Create HEC Token** — Add a new token, select allowed indexes, and note the token value.
3. **Add Destination in Databahn UI** — SIEM → Add Destination → Splunk. Enter the HEC URL and token.
4. **Configure Index Routing** — Map each source connector to an index and sourcetype (for example `pan:traffic` → `netfw`).
5. **Test Delivery** — Click Test Delivery and confirm the event arrives with `index=<your-index> sourcetype=databahn:dcef`.

## Authentication

```bash
# Test the HEC endpoint
curl -k "https://splunk.corp.example.com:8088/services/collector/event" \
  -H "Authorization: Splunk YOUR-HEC-TOKEN" \
  -d '{"event": {"message": "databahn-connectivity-test"}, "sourcetype": "databahn:dcef"}'
```

## Data Format

Events are wrapped in the HEC envelope with the DCEF payload under `event`.

```json
{
  "time": 1731681137,
  "host": "databahn-agent-01",
  "index": "netfw",
  "sourcetype": "databahn:dcef",
  "event": {
    "dcef_version": "1.0",
    "source_connector": "palo-alto",
    "log_type": "TRAFFIC",
    "action": "allow",
    "src_ip": "10.10.5.42",
    "dst_ip": "203.0.113.15"
  }
}
```

## Troubleshooting

:::warning[400 Bad Request from HEC]
The target index may not be allowed for the token. Edit the token's allowed indexes list in Splunk settings.
:::

:::warning[Events indexed with wrong timestamp]
Ensure the sourcetype does not override `TIME_PREFIX`. The integration sends epoch time in the HEC `time` field, which should take precedence.
:::

:::warning[HEC connection refused]
Verify HEC is enabled globally and that port 8088 (or your custom port) is reachable from the Databahn agent host.
:::

## Known Limitations

- Maximum HEC payload size is 1 MB per request (configurable in Splunk)
- Indexer acknowledgment mode adds latency and is disabled by default
- Metrics indexes are not supported — events route to event indexes only
