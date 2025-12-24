import type { NormalizedRecord, RawRecord, ValidationIssue } from "@/lib/types/records";
import { audit } from "./audit";

function asString(v: unknown): string | undefined {
  if (typeof v === "string") return v.trim() || undefined;
  if (typeof v === "number") return String(v);
  return undefined;
}

function normalizeDate(v: unknown): string | undefined {
  const s = asString(v);
  if (!s) return undefined;

  // Accept YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;

  // Accept DD/MM/YYYY
  const m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (m) return `${m[3]}-${m[2]}-${m[1]}`;

  return undefined;
}

function normalizeSex(v: unknown): "M" | "F" | "X" | undefined {
  const s = asString(v)?.toLowerCase();
  if (!s) return undefined;
  if (["m", "male", "maschio"].includes(s)) return "M";
  if (["f", "female", "femmina"].includes(s)) return "F";
  if (["x", "other", "altro"].includes(s)) return "X";
  return undefined;
}

function normalizeSmoker(v: unknown): "YES" | "NO" | "UNKNOWN" | undefined {
  const s = asString(v)?.toLowerCase();
  if (!s) return undefined;
  if (["yes", "y", "si", "sì", "true", "1"].includes(s)) return "YES";
  if (["no", "n", "false", "0"].includes(s)) return "NO";
  return "UNKNOWN";
}

export function normalizeRecord(raw: RawRecord) {
  const issues: ValidationIssue[] = [];

  const id =
    asString(raw["id"]) ??
    asString(raw["patient_id"]) ??
    (globalThis.crypto?.randomUUID?.() ?? `rec_${Date.now()}`);

  const normalized: NormalizedRecord = {
    id,
    firstName: asString(raw["firstName"] ?? raw["first_name"] ?? raw["nome"]),
    lastName: asString(raw["lastName"] ?? raw["last_name"] ?? raw["cognome"]),
    dob: normalizeDate(raw["dob"] ?? raw["date_of_birth"] ?? raw["data_nascita"]),
    sex: normalizeSex(raw["sex"] ?? raw["gender"] ?? raw["sesso"]),
    phone: asString(raw["phone"] ?? raw["telefono"]),
    email: asString(raw["email"]),
    smoker: normalizeSmoker(raw["smoker"] ?? raw["fumatore"]),
    notes: asString(raw["notes"] ?? raw["note"]),
    lastVisit: normalizeDate(raw["last_visit"] ?? raw["ultima_visita"]),
  };

  const allergiesRaw = asString(raw["allergies"] ?? raw["allergie"]);
  if (allergiesRaw) {
    normalized.allergies = allergiesRaw
      .split(/[;,]/)
      .map((x) => x.trim())
      .filter(Boolean);
  }

  const auditEvents = [
    audit("normalize", "rule", {
      before: raw,
      after: normalized,
      note: "Canonicalized common clinic fields (aliases, formats, enums).",
    }),
  ];

  return { normalized, issues, auditEvents };
}
