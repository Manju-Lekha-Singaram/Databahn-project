---
title: Microsoft Sentinel
sidebar_label: Microsoft Sentinel
description: Route normalized events to Microsoft Sentinel workspaces via the DCR ingestion API.
---

<p>
  <span className="pill pill--teal">SIEM Integration</span>
  <span className="pill pill--green">Stable · v2.4.1</span>
</p>

# Microsoft Sentinel

Route normalized DCEF events to Microsoft Sentinel workspaces via the Azure Monitor DCR (Data Collection Rule) ingestion API.

## Overview

The Sentinel integration delivers events to custom tables in your Log Analytics workspace through Data Collection Rules. Field mapping from DCEF to Sentinel columns is configurable per table, with sensible defaults for common schemas.

## Prerequisites

- An Azure Log Analytics workspace with Microsoft Sentinel enabled
- A Data Collection Endpoint (DCE) and Data Collection Rule (DCR) for custom log ingestion
- An app registration with the **Monitoring Metrics Publisher** role on the DCR
- Databahn Agent v3.2+ with outbound HTTPS (443) access to the DCE endpoint

## Setup Steps

1. **Create Data Collection Endpoint** — In Azure Monitor: Data Collection Endpoints → Create. Note the logs ingestion URI.
2. **Create Custom Table** — In the Log Analytics workspace, create a custom table (for example `Databahn_CL`) with a DCR-based schema.
3. **Assign Role** — Grant the app registration the **Monitoring Metrics Publisher** role on the DCR.
4. **Add Destination in Databahn UI** — SIEM → Add Destination → Microsoft Sentinel. Enter DCE URI, DCR immutable ID, table name, and app credentials.
5. **Map Fields and Route** — Review the DCEF-to-column mapping, attach source connectors, and click Test Delivery.

## Authentication

```bash
# Request an Azure Monitor ingestion token
curl -X POST "https://login.microsoftonline.com/TENANT_ID/oauth2/v2.0/token" \
  -d "client_id=CLIENT_ID" \
  -d "client_secret=CLIENT_SECRET" \
  -d "scope=https://monitor.azure.com/.default" \
  -d "grant_type=client_credentials"
```

## Data Format

Events are posted to the DCR ingestion endpoint as JSON arrays matching the custom table schema.

```json
[
  {
    "TimeGenerated": "2024-11-15T14:32:17Z",
    "SourceConnector": "palo-alto",
    "LogType": "TRAFFIC",
    "Action": "allow",
    "SrcIp": "10.10.5.42",
    "DstIp": "203.0.113.15",
    "RawDcef": "{...}"
  }
]
```

## Troubleshooting

:::warning[Events accepted but not visible in Sentinel]
DCR-based ingestion can take 5–15 minutes to appear on first use while the table pipeline initializes.
:::

:::warning[403 from the ingestion endpoint]
Role assignments on the DCR can take up to 30 minutes to propagate. Verify the app holds **Monitoring Metrics Publisher** on the DCR itself, not just the workspace.
:::

## Known Limitations

- Single event batches are capped at 1 MB by the Azure Monitor ingestion API
- Custom table column changes require updating the DCR transformation
- Basic Logs tier tables do not support analytics rules on ingested data
