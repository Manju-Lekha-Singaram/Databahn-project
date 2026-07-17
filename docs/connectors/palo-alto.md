---
title: Palo Alto Firewall / Panorama
sidebar_label: Palo Alto Firewall
description: Ingest firewall logs, threat intelligence, and traffic analytics from Palo Alto Networks NGFW and Panorama.
---

<p>
  <span className="pill pill--teal">Connector</span>
  <span className="pill pill--green">Stable · v2.4.1</span>
</p>

# Palo Alto Firewall / Panorama

Ingest firewall logs, threat intelligence, and traffic analytics from Palo Alto Networks NGFW and Panorama. All events normalize into DCEF format for seamless SIEM routing.

## Overview

The Palo Alto connector supports Traffic, Threat, URL Filtering, WildFire Submission, and System log types. Events normalize into DCEF (Databahn Common Event Format) before routing to your configured SIEM destinations. Supports direct NGFW connections and centralized Panorama deployments.

## Prerequisites

- Palo Alto NGFW running PAN-OS 9.0 or later (10.x+ recommended)
- Panorama (optional) — PAN-OS 9.1+ for centralized management
- Databahn Agent v3.2+ on a host with network access to the firewall
- API admin account with Log Viewer and Device Admin roles
- Outbound port 514 (Syslog/UDP) or 6514 (TLS) open to agent IP

## Setup Steps

1. **Install Databahn Agent** — Deploy the agent on a host reachable by the Palo Alto device. Note the agent IP — required in step 2.
2. **Configure Syslog Server Profile** — In PAN-OS: Device → Server Profiles → Syslog → Add. Set the agent IP, port 514 (UDP) or 6514 (TLS), format IETF.
3. **Create Log Forwarding Profile** — Under Objects → Log Forwarding, enable Traffic, Threat, URL Filtering, WildFire Submission, and System log types.
4. **Apply Profile to Security Policy** — Edit each Security policy rule and set the Log Forwarding field to the profile. Commit the configuration.
5. **Add Connector in Databahn UI** — Connectors → Add Connector → Palo Alto. Enter device IP, API key, select log types. Click Test Connection.

## Authentication

:::tip[Recommended]
API Key authentication. Generate via the PAN-OS REST API and paste into the Databahn connector settings. Credentials are encrypted at rest using AES-256.
:::

```bash
# 1. Generate API key
curl -k "https://192.168.1.1/api/?type=keygen&user=db-api-user&password=YOUR_PASS"

# 2. Expected XML response
<response status="success">
  <result>
    <key>LUFRPT1YWlhiZm5pcm1...key</key>
  </result>
</response>

# 3. Test API access
curl -k -H "X-PAN-KEY: LUFRPT1YWlhi..." \
  "https://192.168.1.1/api/?type=op&cmd=<show><system><info></info></system></show>"
```

## Data Format

Palo Alto Syslog messages are normalized into DCEF JSON before delivery to SIEM destinations.

```json
{
  "dcef_version": "1.0",
  "timestamp": "2024-11-15T14:32:17Z",
  "source_connector": "palo-alto",
  "device_id": "PA-5250-PROD-01",
  "log_type": "TRAFFIC",
  "action": "allow",
  "src_ip": "10.10.5.42",
  "dst_ip": "203.0.113.15",
  "src_port": 54231,
  "dst_port": 443,
  "protocol": "TCP",
  "bytes_sent": 4096,
  "bytes_received": 128440,
  "app": "ssl",
  "rule": "CORP-OUTBOUND-HTTPS"
}
```

## Troubleshooting

:::warning[No events in Databahn Event Stream]
Verify the Syslog profile is applied and committed. Run `ping host {agent-ip} source {firewall-ip}` from PAN-OS CLI.
:::

:::warning[Authentication error (403 Forbidden)]
API keys expire every 30 days by default — regenerate via the keygen endpoint. Ensure no trailing whitespace in the key.
:::

:::warning[Duplicate events in SIEM]
Ensure only one Syslog profile targets the Databahn agent. Multiple forwarding profiles pointing to the same destination cause duplication.
:::

:::warning[High latency (&gt;30s delay)]
Switch from UDP to TCP transport. For &gt;10K EPS environments, deploy a dedicated agent instance per firewall cluster.
:::

## Known Limitations

- Decryption logs require SSL/TLS inspection enabled on the Palo Alto device
- WildFire analysis reports polled every 5 minutes — not real-time
- PAN-OS versions below 9.0 are not supported
- GlobalProtect VPN logs require a separate connector configuration entry
- Maximum sustained ingestion: 50,000 events/second per agent instance
- Custom log formats may require a custom parser — contact Databahn support
