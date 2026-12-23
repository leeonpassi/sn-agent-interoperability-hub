# Agent Interoperability Hub Live

Reconcile a handoff across a case, entitlement evidence and voice transcript.

**[Download ServiceNow update set](https://github.com/leeonpassi/sn-agent-interoperability-hub/releases/download/live-v1.0.0/x_snc_wf_bridge.xml)** · [Installation and workflow guide](live/README.md) · [Source](live/)

Import the XML in a development instance, preview and commit, then open **Agent Interoperability Hub → Live workspace**. The scoped app runs on ServiceNow and saves review outcomes. The earlier project below is separate and is not required for this release.

---

# Agent Interoperability Hub

[![Verify](https://github.com/leeonpassi/sn-agent-interoperability-hub/actions/workflows/check.yml/badge.svg)](https://github.com/leeonpassi/sn-agent-interoperability-hub/actions/workflows/check.yml)

Run the contract and voice checks independently on one handoff. Both peers must pass, the case identifiers must match and the single contract must identify the same tenant with priority coverage in both sources. Inspect nested peer results in the export. The two local engines are snapshots from [Data Intelligence](https://github.com/leeonpassi/sn-enterprise-data-intelligence/blob/main/lux/domain.mjs) and [Voice Assurance](https://github.com/leeonpassi/sn-voice-ai-assurance/blob/main/lux/domain.mjs). Refresh contracts.mjs and calls.mjs together with their tests when rules change. Input provenance and identity must be established upstream.

## Analyze your own evidence

Use Node 24 and pnpm 10.34.6. Start from the repository root. The command line needs no dependencies. Replace [pass.json](lux/pass.json) with a normalized export that follows the same structure. Use pseudonymous identifiers and keep sensitive input outside the repository.

```sh
node lux/cli.mjs lux/pass.json
node --test lux/domain.test.mjs
cd lux
pnpm install --frozen-lockfile --ignore-scripts
pnpm build
pnpm start
```

Open [the local LUX app](http://127.0.0.1:4824). Select **Open JSON file**, then **Run checks**. Review each flagged item at its one-based source position. Correct the source and rerun. **Export report** downloads the decision and findings. Editing input clears stale results. **Load example** provides a separate practice case.

![Example review in the standalone LUX app](lux/preview.png)

### Automation and deployment

Pipe JSON to `node lux/cli.mjs` or pass one file path. Exit 0 means every check passed, 1 means the input could not be processed and 2 means human review. The limit is 1 MiB, with up to 5,000 rows per list. Reports show up to 100 findings per analysis. Percentages count passing rules, so use the decision and failed IDs for gating. A passing result never triggers a write or approval.

Run the standalone UI in Docker from the repository root. Keep the loopback binding and port shown.

```sh
docker build -t sn-agent-interoperability-hub-lux lux
docker run --rm --read-only --cap-drop ALL -p 127.0.0.1:4824:4824 sn-agent-interoperability-hub-lux
```

### Architecture and limits

The [LUX page](lux/src/lux/pages/home/page.js) uses ServiceNow AIUXElement and the native alert component. The pinned browser build uses the package's versioned modules, disables remote theme lookup and uses its no-op telemetry module. Recheck those internal paths when upgrading. Installation needs registry access. Runtime needs no instance, model key or remote API. The HTTP server serves static assets only. Review files stay in the browser. Keep exported reports private because method labels and operational metrics may be sensitive.

The browser and CLI share [validation](lux/analyze.mjs), [domain rules](lux/domain.mjs) and the [Build Agent scorecard](lux/score.mjs). A test compares the scoring source with the scoped app. Checks are deterministic. Use human review for meaning, authenticity and final authorization. This local single-user tool has no authentication or durable audit log. For shared hosting, add identity, access control, audit retention and approved data handling first.

## Separate ServiceNow simulation

The original scoped app and root Compose service below exercise policy and approval scenarios. They use a different input contract from the standalone analyzer. Keep simulation records separate from operational evidence.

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
