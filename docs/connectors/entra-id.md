---
title: Microsoft Entra ID
sidebar_label: Microsoft Entra ID
description: Ingest identity and access events, sign-in logs, and audit trails from Microsoft Entra ID (Azure AD).
---

<p>
  <span className="pill pill--teal">Connector</span>
  <span className="pill pill--green">Stable · v2.4.1</span>
</p>

# Microsoft Entra ID

Ingest identity and access events, sign-in logs, and audit trails from Microsoft Entra ID (formerly Azure AD). All events normalize into DCEF format for seamless SIEM routing.

## Overview

The Entra ID connector supports Sign-in, Audit, Provisioning, and Risk Detection log types, collected via the Microsoft Graph API. Events normalize into DCEF (Databahn Common Event Format) before routing to your configured SIEM destinations.

## Prerequisites

- Microsoft Entra ID P1 or P2 license (P2 required for Risk Detection logs)
- An app registration with `AuditLog.Read.All` and `Directory.Read.All` Graph API permissions
- Databahn Agent v3.2+ with outbound HTTPS (443) access to `graph.microsoft.com`
- Tenant ID, Client ID, and Client Secret for the app registration

## Setup Steps

1. **Create App Registration** — In the Entra admin center: Identity → Applications → App registrations → New registration.
2. **Grant API Permissions** — Add `AuditLog.Read.All` and `Directory.Read.All` (application type) and grant admin consent.
3. **Create Client Secret** — Under Certificates & secrets, create a client secret and note its value.
4. **Add Connector in Databahn UI** — Connectors → Add Connector → Microsoft Entra ID. Enter Tenant ID, Client ID, and Client Secret.
5. **Select Log Types** — Choose Sign-in, Audit, Provisioning, and/or Risk Detection streams. Click Test Connection.

## Authentication

:::tip[Recommended]
OAuth 2.0 client credentials flow via app registration. Client secrets are encrypted at rest using AES-256. Rotate secrets at least every 90 days.
:::

```bash
# Request a Graph API token
curl -X POST "https://login.microsoftonline.com/TENANT_ID/oauth2/v2.0/token" \
  -d "client_id=CLIENT_ID" \
  -d "client_secret=CLIENT_SECRET" \
  -d "scope=https://graph.microsoft.com/.default" \
  -d "grant_type=client_credentials"
```

## Data Format

Graph API events are normalized into DCEF JSON before delivery to SIEM destinations.

```json
{
  "dcef_version": "1.0",
  "timestamp": "2024-11-15T09:12:44Z",
  "source_connector": "entra-id",
  "log_type": "SIGN_IN",
  "user_principal_name": "jdoe@corp.example.com",
  "app_display_name": "Office 365",
  "status": "success",
  "ip_address": "198.51.100.24",
  "location": "Chennai, IN",
  "conditional_access": "satisfied"
}
```

## Troubleshooting

:::warning[401 Unauthorized from Graph API]
The client secret may have expired. Create a new secret in the app registration and update the connector settings.
:::

:::warning[Missing Risk Detection events]
Risk Detection logs require an Entra ID P2 license. Verify the tenant license tier.
:::

:::warning[Sign-in logs delayed]
Graph API sign-in logs can lag by 2–5 minutes at the source. This is a Microsoft-side limitation, not a connector issue.
:::

## Known Limitations

- Sign-in log availability depends on Microsoft Graph API latency (typically 2–5 minutes)
- Risk Detection logs require an Entra ID P2 license
- B2C tenants require a separate connector configuration entry
- Maximum polling frequency: once per 60 seconds per log stream
