import type { AuditActor, AuditEvent } from "@/lib/types/records";

export function audit(
  step: AuditEvent["step"],
  actor: AuditActor,
  payload: Partial<AuditEvent> = {}
): AuditEvent {
  return {
    step,
    actor,
    ts: new Date().toISOString(),
    ...payload,
  };
}
