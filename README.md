# Agent Interoperability Hub

[![Verify](https://github.com/leeonpassi/sn-agent-interoperability-hub/actions/workflows/check.yml/badge.svg)](https://github.com/leeonpassi/sn-agent-interoperability-hub/actions/workflows/check.yml)

**Can both agents hand off this case?** The contract agent must confirm coverage and the quality agent must clear the conversation. Reject mismatched case references and unavailable tools before the handoff.

**For Integration architect • Service desk** · [Architecture and operations](OPERATIONS.md) · [Policy](policy.mjs) · [Instance tests](instance_test.py)

## Five-minute partner demo

Open `/x_snc_lp_bridge_workbench.do` on an installed instance with the requester role.

1. Start with **Mismatched case**. The policy reports **STOP**. Explain the failed check to the business owner.
2. Choose **Aligned handoff** to get **READY**. Edit a value to isolate its effect on the score.
3. Select **Save simulation**, then **Verify saved result**. The server independently recomputes the decision. The preview never authorizes a business action.
4. Return to the original example, save it and use **Run AI workflow** as an administrator in a demo instance. This consumes platform capacity. Submission is asynchronous. The integration test verifies both plan completion and the actual tool result.

Install [Enterprise Data Intelligence](https://github.com/leeonpassi/sn-enterprise-data-intelligence) and [Voice AI Assurance](https://github.com/leeonpassi/sn-voice-ai-assurance) on the same instance. The user needs all three requester roles.

Run conflicting example and inspect HOLD and FAIL. Run corrected example for MATCH and PASS. Both adapters use a fixed origin, tool name allowlist, initialize, initialized notification, tool discovery, read-only annotation check and tools/call. The browser applies a 15-second timeout to each call. An unavailable dependency cannot clear the handoff. The connection uses the current user's scoped MCP routes. The CS1 correlation and ages are simulation fields. A production broker must verify signed correlation, freshness and origin server-side. No external A2A agent, Action Fabric approval or case write is asserted.

## Decision rules

All checks must pass. The percentage is descriptive. A single failed rule holds the decision.

| Check | Response to failure |
|---|---|
| Two independent checks | Wait for both agents. |
| Same case | Reconcile the case IDs. |
| Read-only delegation | Remove write authority. |
| Both tools cleared | Investigate the upstream decision or outage. |
| Responses under 5 minutes | Discard expired responses and rerun both tools. |

## Input contract

The root object has one rows array. The first field below is a unique row identifier. Additional fields and empty batches fail validation. Compare [initial input](sample.json) and [corrected input](passing.json).

| Key | Meaning | Accepted values |
|---|---|---|
| agent | Agent | Contract, Voice |
| caseId | Case | CS1, CS2 |
| result | Outcome | MATCH, HOLD, PASS, FAIL, Unavailable |
| mode | Access | Read, Write |
| age | Age (min) | Integer from 0 to 1440 |

## Run locally

Use Node 24 and run commands at the repository root.

```sh
node --test test.mjs
node init.mjs
docker compose up --build --wait
node smoke.mjs
docker compose down
```

The container listens on loopback port 8333. The Docker ledger is independent of ServiceNow. Use the [installation and rollback guide](OPERATIONS.md) for the native app.

## Scope

Connected checks call the two scoped JSON-RPC MCP tools with fixed synthetic examples in the same authenticated session. Case correlation is local. External A2A transport and native OAuth client invocation are separate release gates. The API, UI and tests use synthetic data. No customer data, provider credentials or installed application ZIP is checked into the repository. This independent partner example is not an official ServiceNow product.
