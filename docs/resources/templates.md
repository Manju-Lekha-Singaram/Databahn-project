---
title: Templates
sidebar_label: Templates
description: Ready-made routing and parsing templates for common Databahn deployments.
---

<p>
  <span className="pill pill--teal">Resource</span>
</p>

# Templates

Ready-made routing and parsing templates to get common Databahn deployments running quickly. Import a template from the Databahn UI under **Settings → Templates → Import**.

## Routing Templates

- **Firewall → Sentinel** — Palo Alto Traffic and Threat logs routed to a Sentinel custom table with severity-based filtering
- **Identity → Splunk** — Entra ID sign-in and audit logs routed to a dedicated `identity` index with CIM-compliant sourcetypes
- **EDR fan-out** — CrowdStrike detections duplicated to both Sentinel and Elastic for migration scenarios

## Parser Templates

- **Syslog IETF (RFC 5424)** — baseline parser for standards-compliant syslog sources
- **CEF fallback** — maps ArcSight CEF fields onto DCEF for legacy sources
- **Custom JSON** — starting point for building parsers against arbitrary JSON payloads

## Using a Template

1. Download the template `.dbt` file from this page or the in-app gallery.
2. In the Databahn UI, go to **Settings → Templates → Import** and upload the file.
3. Review the generated connector/destination mappings and adjust names to match your environment.
4. Activate the routing rule. Events flow immediately — no agent restart required.

:::tip
Templates are versioned with the platform. A template exported from v2.4 imports cleanly into any v2.x deployment.
:::
