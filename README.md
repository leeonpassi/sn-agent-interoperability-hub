# Agent Interoperability Hub · Now Assist

**Escalation coordinator** — A case coordinator is handing off to entitlement support. Compare the case team, account relationship and coverage. Ask for a concise internal handoff.

[Download the update set](https://github.com/leeonpassi/sn-agent-interoperability-hub/releases/download/agentic-v2.0.0/x_snc_ai_bridge.xml) · [SHA-256](https://github.com/leeonpassi/sn-agent-interoperability-hub/releases/download/agentic-v2.0.0/SHA256SUMS)

## Your workflow

Open **Agent Interoperability Hub AI → Agent workspace**. Trace the handoff from case to entitlement support and identify the next team action and any mismatch between their states. The native AI agent reads evidence from ServiceNow and stores a briefing for human review.

[Install and run](agentic/README.md) · [Agent and tools](agentic/src/fluent/workflow.now.ts) · [Workspace](agentic/src/client/page.js)

**Required data** — Customer service cases with linked entitlement records. The latest update set uses its own scope and replaces the manual assessment experience for new installations. Earlier versions remain separate.
