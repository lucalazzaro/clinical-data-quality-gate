import type { TrustDecision, ValidationIssue } from "@/lib/types/records";
import { audit } from "./audit";

export function gate(issues: ValidationIssue[]) {
  const reasonCodes = Array.from(new Set(issues.map((i) => i.code)));

  const hasBlocking = issues.some((i) => i.severity === "BLOCKING");
  const hasWarning = issues.some((i) => i.severity === "WARNING");

  const decision: TrustDecision = hasBlocking
    ? "BLOCKED"
    : hasWarning
      ? "WARNING"
      : "TRUSTED";

  const auditEvents = [
    audit("gate", "rule", {
      after: { decision, reasonCodes },
      note: "Explicit trust gate (TRUSTED/WARNING/BLOCKED).",
    }),
  ];

  return { decision, reasonCodes, auditEvents };
}
