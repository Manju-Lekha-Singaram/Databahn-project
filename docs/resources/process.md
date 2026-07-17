---
title: Process Document
sidebar_label: Process Document
description: The standard process for onboarding a new data source into Databahn.
---

<p>
  <span className="pill pill--teal">Resource</span>
</p>

# Process Document

The standard process for onboarding a new data source into Databahn, from request to production routing.

## Onboarding Flow

1. **Request** — The source owner files an onboarding request with device details, expected EPS, and target SIEM destinations.
2. **Review** — The Databahn platform team validates connector availability, capacity headroom, and network reachability.
3. **Staging** — The connector is configured in the staging environment and validated against sample events for parser accuracy.
4. **Field Mapping Sign-off** — SIEM owners review the DCEF-to-destination field mapping and approve.
5. **Production Cutover** — The connector is promoted, routing rules activate, and the source enters a 48-hour hypercare window.

## Roles

- **Source Owner** — provides device access, credentials, and sample events
- **Platform Team** — configures connectors, parsers, and routing rules
- **SIEM Owner** — validates delivered events and detection coverage

## SLAs

- Standard connector onboarding: **5 business days** from request approval
- Custom parser development: **10 business days**, subject to sample quality
- Hypercare response for new sources: **4 business hours**

:::tip
For sources with an existing connector and template, self-service onboarding through the Databahn UI typically completes in under an hour.
:::
