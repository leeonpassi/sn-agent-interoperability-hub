import React, { useState } from "react";
async function rpc(peer, bad) {
  const name = "x_snc_lp_" + peer.key + "_evaluate";
  async function call(method, params, id) {
    const res = await fetch(
      "/api/x_snc_lp_" + peer.key + "/" + peer.key + "_checks/mcp",
      {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: {
          "Content-Type": "application/json",
          "X-UserToken": window.g_ck,
        },
        body: JSON.stringify({ jsonrpc: "2.0", method, params, id }),
      },
    );
    if (!res.ok) throw Error();
    if (!id) return;
    const packet = await res.json();
    if (packet.id !== id || packet.error) throw Error();
    return packet.result;
  }
  await call(
    "initialize",
    {
      protocolVersion: "2025-03-26",
      clientInfo: { name: "Partner Hub", version: "1" },
      capabilities: {},
    },
    1,
  );
  await call("notifications/initialized", {});
  const list = await call("tools/list", {}, 2);
  if (!list.tools.some((t) => t.name === name && t.annotations.readOnlyHint))
    throw Error();
  const result = await call(
    "tools/call",
    { name, arguments: { scenario: bad ? peer.bad : peer.data } },
    3,
  );
  const value = JSON.parse(result.content[0].text);
  if (
    value.source !== "simulation" ||
    !(peer.key === "intel" ? ["HOLD", "MATCH"] : ["PASS", "FAIL"]).includes(
      value.decision,
    )
  )
    throw Error();
  return value.decision;
}
export default function Special({ guide, select, busy, input }) {
  const [msg, set] = useState(""),
    [running, wait] = useState(false);
  async function check(bad) {
    wait(true);
    set("Discovering read-only tools…");
    const responses = await Promise.allSettled(
      guide.peers.map((peer) => rpc(peer, bad)),
    );
    const rows = guide.good.rows.map((r, i) => ({
      ...r,
      result: responses[i].value || "Unavailable",
      age: 0,
    }));
    select({ rows });
    set(
      "Last tool responses · " +
        rows.map((r) => r.agent + " " + r.result).join(" / "),
    );
    wait(false);
  }
  return (
    <>
      <h2>Connected rehearsal</h2>
      <p>
        Call the installed contract and voice tools with fixed examples for CS1.
        This replaces the observations above. No case is updated.
      </p>
      <div className="line">
        {["Run conflicting example", "Run corrected example"].map((s, i) => (
          <button
            key={s}
            disabled={busy || running}
            onClick={() => check(i === 0)}
          >
            {s}
          </button>
        ))}
      </div>
      <p role="status">{msg}</p>
    </>
  );
}
