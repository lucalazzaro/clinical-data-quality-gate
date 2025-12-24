import type { NormalizedRecord, ValidationIssue } from "@/lib/types/records";
import { audit } from "./audit";

export function validateRecord(normalized: NormalizedRecord) {
  const issues: ValidationIssue[] = [];

  // Critical fields (simple and human-readable)
  const required: Array<keyof NormalizedRecord> = ["firstName", "lastName", "dob"];
  for (const f of required) {
    if (!normalized[f]) {
      issues.push({
        code: "MISSING_REQUIRED_FIELD",
        severity: "BLOCKING",
        field: String(f),
        message: `Missing required field: ${String(f)}`,
      });
    }
  }

  // Email sanity (non-blocking could be WARNING, but for now BLOCKING to show the gate)
  if (normalized.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized.email)) {
    issues.push({
      code: "INVALID_EMAIL",
      severity: "BLOCKING",
      field: "email",
      message: "Email address is not valid.",
    });
  }

  // DOB plausible range
  if (normalized.dob) {
    const year = Number(normalized.dob.slice(0, 4));
    const currentYear = new Date().getFullYear();
    if (year < 1900 || year > currentYear) {
      issues.push({
        code: "DOB_OUT_OF_RANGE",
        severity: "BLOCKING",
        field: "dob",
        message: "Date of birth is not plausible.",
      });
    }
  }

  // Example WARNING (to make the yellow light possible)
  if (normalized.smoker === "UNKNOWN") {
    issues.push({
      code: "SMOKER_STATUS_UNCLEAR",
      severity: "WARNING",
      field: "smoker",
      message: "Smoking status is unclear (review suggested).",
    });
  }

  const auditEvents = [
    audit("validate", "rule", {
      after: { issuesCount: issues.length },
      note: "Required fields + basic plausibility checks.",
    }),
  ];

  return { issues, auditEvents };
}
