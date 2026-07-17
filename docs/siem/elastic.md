---
title: Elastic SIEM
sidebar_label: Elastic SIEM
description: Index events into Elasticsearch with ECS mapping and Fleet integration.
---

<p>
  <span className="pill pill--teal">SIEM Integration</span>
  <span className="pill pill--amber">Beta · v0.9.2</span>
</p>

# Elastic SIEM

Index normalized DCEF events into Elasticsearch with automatic ECS (Elastic Common Schema) field mapping and Fleet integration.

## Overview

The Elastic integration bulk-indexes events into data streams with DCEF fields mapped to ECS v8.11. Detections created in Elastic Security work out of the box against the mapped fields. This integration is currently in **beta**.

## Prerequisites

- Elasticsearch 8.11+ (Elastic Cloud or self-managed)
- An API key with `create_doc` privilege on the target data streams
- Databahn Agent v3.2+ with outbound HTTPS (9243/443 for Elastic Cloud, 9200 for self-managed) access
- Optional: Fleet server for agent policy management

## Setup Steps

1. **Create API Key** — In Kibana: Stack Management → Security → API Keys → Create. Restrict to the `logs-databahn.*` data streams.
2. **Install Integration Assets** — Install the Databahn integration package from the Kibana integrations page (adds index templates and dashboards).
3. **Add Destination in Databahn UI** — SIEM → Add Destination → Elastic. Enter the Elasticsearch URL and API key.
4. **Select ECS Mapping Version** — Choose ECS v8.11 (default) or a custom mapping file.
5. **Test Delivery** — Click Test Delivery and confirm documents appear in `logs-databahn.dcef-default`.

## Authentication

```bash
# Test the Elasticsearch endpoint with an API key
curl "https://elastic.corp.example.com:9243/_cluster/health" \
  -H "Authorization: ApiKey YOUR_BASE64_API_KEY"
```

## Data Format

Events are bulk-indexed into data streams with ECS field names.

```json
{
  "@timestamp": "2024-11-15T14:32:17Z",
  "event.dataset": "databahn.dcef",
  "event.action": "allow",
  "observer.vendor": "Palo Alto Networks",
  "source.ip": "10.10.5.42",
  "destination.ip": "203.0.113.15",
  "network.transport": "tcp",
  "labels.source_connector": "palo-alto"
}
```

## Troubleshooting

:::warning[version_conflict_engine_exception during bulk indexing]
Documents are routed to a data stream — ensure the destination writes with `create` op type, which the integration uses by default. Custom pipelines that set `_id` can cause conflicts.
:::

:::warning[Fields not mapped to ECS]
Confirm the Databahn integration package is installed so the index templates apply before the first document is indexed.
:::

## Known Limitations

- Beta status — ECS mapping coverage is approximately 85% of DCEF fields
- Elasticsearch versions below 8.11 are not supported
- Cross-cluster search destinations are not supported
- Maximum bulk request size: 10 MB
