export type TrustDecision = "TRUSTED" | "WARNING" | "BLOCKED";
export type IssueSeverity = "INFO" | "WARNING" | "BLOCKING";

export type ValidationIssue = {
  code: string;
  severity: IssueSeverity;
  field?: string;
  message: string;
};

export type AuditActor = "rule" | "ai" | "user";

export type AuditEvent = {
  step: "ingest" | "normalize" | "validate" | "consistency" | "dedup" | "gate";
  actor: AuditActor;
  before?: unknown;
  after?: unknown;
  note?: string;
  ts: string;
};

export type RawRecord = Record<string, unknown>;

export type NormalizedRecord = {
  id: string;
  firstName?: string;
  lastName?: string;
  dob?: string;
  sex?: "M" | "F" | "X";
  phone?: string;
  email?: string;
  smoker?: "YES" | "NO" | "UNKNOWN";
  allergies?: string[];
  notes?: string;
  lastVisit?: string;
};

export type PipelineResult = {
  raw: RawRecord;
  normalized: NormalizedRecord;
  issues: ValidationIssue[];
  decision: TrustDecision;
  reasonCodes: string[];
  mergeCandidates: Array<{ candidateId: string; reason: string }>;
  audit: AuditEvent[];
};

