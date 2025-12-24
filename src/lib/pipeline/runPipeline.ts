import type { PipelineResult, RawRecord } from "@/lib/types/records";
import { audit } from "./audit";
import { normalizeRecord } from "./normalize";
import { validateRecord } from "./validate";
import { gate } from "./gate";

export function runPipeline(raw: RawRecord): PipelineResult {
  const ingestAudit = audit("ingest", "rule", {
    after: { received: true },
    note: "Received raw record.",
  });

  const n = normalizeRecord(raw);
  const v = validateRecord(n.normalized);
  const g = gate([...n.issues, ...v.issues]);

  return {
    raw,
    normalized: n.normalized,
    issues: [...n.issues, ...v.issues],
    decision: g.decision,
    reasonCodes: g.reasonCodes,
    mergeCandidates: [],
    audit: [ingestAudit, ...n.auditEvents, ...v.auditEvents, ...g.auditEvents],
  };
}
