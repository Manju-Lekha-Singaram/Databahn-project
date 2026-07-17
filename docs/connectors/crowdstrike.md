---
title: CrowdStrike
sidebar_label: CrowdStrike
description: Ingest endpoint detection, process telemetry, and threat graph events from CrowdStrike Falcon.
---

<p>
  <span className="pill pill--teal">Connector</span>
  <span className="pill pill--green">Stable · v2.4.1</span>
</p>

# CrowdStrike

Ingest endpoint detection, process telemetry, and threat graph events from CrowdStrike Falcon. All events normalize into DCEF format for seamless SIEM routing.

## Overview

The CrowdStrike connector consumes the Falcon Event Streams API for Detections, Incidents, Auth Activity, and RTR (Real Time Response) session events. Events normalize into DCEF (Databahn Common Event Format) before routing to your configured SIEM destinations.

## Prerequisites

- CrowdStrike Falcon Insight or Falcon Complete subscription
- API client with **Event Streams: Read** scope created in the Falcon console
- Databahn Agent v3.2+ with outbound HTTPS (443) access to your Falcon cloud region
- Client ID and Client Secret for the Falcon API client

## Setup Steps

1. **Create Falcon API Client** — In the Falcon console: Support and resources → API clients and keys → Create API client.
2. **Assign Scopes** — Grant the **Event Streams: Read** scope (add **Detections: Read** for enriched detection metadata).
3. **Note Cloud Region** — Identify your Falcon cloud (us-1, us-2, eu-1, gov-1); the connector needs the matching base URL.
4. **Add Connector in Databahn UI** — Connectors → Add Connector → CrowdStrike. Enter Client ID, Client Secret, and region.
5. **Select Event Types** — Choose Detections, Incidents, Auth Activity, and/or RTR sessions. Click Test Connection.

## Authentication

:::tip[Recommended]
OAuth 2.0 client credentials against the Falcon API gateway. Tokens auto-refresh every 30 minutes; credentials are encrypted at rest using AES-256.
:::

```bash
# Request a Falcon API token
curl -X POST "https://api.crowdstrike.com/oauth2/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "client_id=CLIENT_ID&client_secret=CLIENT_SECRET"
```

## Data Format

Falcon events are normalized into DCEF JSON before delivery to SIEM destinations.

```json
{
  "dcef_version": "1.0",
  "timestamp": "2024-11-15T11:47:03Z",
  "source_connector": "crowdstrike",
  "log_type": "DETECTION",
  "severity": "high",
  "hostname": "WS-ENG-0142",
  "tactic": "Defense Evasion",
  "technique": "T1055 Process Injection",
  "file_name": "svch0st.exe",
  "action_taken": "process_killed"
}
```

## Troubleshooting

:::warning[Stream connection drops after 25 minutes]
Event Stream connections are refreshed by Falcon roughly every 25 minutes. The agent reconnects automatically; sustained drops indicate a network idle timeout — check any intermediate proxy settings.
:::

:::warning[403 from the API gateway]
Verify the API client has the **Event Streams: Read** scope and that the base URL matches your Falcon cloud region.
:::

:::warning[Missing RTR session events]
RTR events require connector v2.3+ and the RTR audit feature enabled in the Falcon console.
:::

## Known Limitations

- Historical events older than 7 days cannot be replayed from Event Streams
- RTR session events require Falcon Insight XDR or Falcon Complete
- One Event Streams consumer per API client — use a dedicated client for Databahn
- Maximum sustained ingestion: 50,000 events/second per agent instance
