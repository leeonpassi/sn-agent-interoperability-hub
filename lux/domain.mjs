import {
  list,
  label,
  number,
  percentile,
  report,
  requireValue,
} from "./core.mjs";
export const title = "Agent Interoperability Hub",
  port = 4824;
import * as contracts from "./contracts.mjs";
import * as calls from "./calls.mjs";
export const purpose =
  "Decide whether a priority handoff has matching contract evidence and a reviewed conversation.";
export const guide =
  "Include both peer inputs for one case. Match case, tenant and contract exactly. Both checks run locally.";
export const example = {
  coverage: { caseId: "A1", ...contracts.example },
  conversation: {
    caseId: "A1",
    tenant: "T1",
    contract: "C1",
    ...calls.example,
  },
};
export function analyze({ coverage, conversation }) {
  const a = contracts.analyze(coverage),
    b = calls.analyze(conversation);
  const issues = [
    ...a.issues.map((x) => "Contract · " + x),
    ...b.issues.map((x) => "Voice · " + x),
  ];
  const match =
    label(coverage.caseId, "coverage case") ===
      label(conversation.caseId, "conversation case") &&
    coverage.crm.length === 1 &&
    coverage.billing.length === 1 &&
    ["tenant", "contract"].every(
      (k) => coverage.crm[0][k] === label(conversation[k], k),
    );
  if (!match)
    issues.unshift("Reconcile the case and single contract across both inputs");
  const priority =
    coverage.crm[0]?.tier === "priority" &&
    coverage.billing[0]?.tier === "priority";
  if (!priority)
    issues.unshift("Obtain verified priority coverage before handoff");
  const result = report(
    { "Contract checks": a.percent + "%", "Voice checks": b.percent + "%" },
    {
      match,
      priority,
      contract: a.failedIds.length === 0,
      voice: b.failedIds.length === 0,
    },
    issues,
  );
  return {
    ...result,
    peers: { contract: a, voice: b },
    issueCount:
      issues.length -
      a.issues.length -
      b.issues.length +
      a.issueCount +
      b.issueCount,
  };
}
