"use client";

import { useMemo, useState } from "react";
import TrafficLight, { LightState } from "@/components/TrafficLight";
import { runPipeline } from "@/lib/pipeline/runPipeline";

function toLightState(decision: string): LightState {
  if (decision === "TRUSTED") return "OK";
  if (decision === "WARNING") return "ATTENTION";
  return "BLOCKED";
}

export default function DemoPage() {
  const [form, setForm] = useState({
    first_name: "Giulia",
    last_name: "Bianchi",
    date_of_birth: "2099-01-01",
    email: "giulia@@mail.com",
    smoker: "maybe",
    notes: "No known allergies.",
  });

  function onChange<K extends keyof typeof form>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  const result = useMemo(() => {
    return runPipeline({
      patient_id: "demo-001",
      ...form,
    });
  }, [form]);

  const light: LightState = toLightState(result.decision);

  const reasons = result.issues
    .filter((i) => i.severity !== "INFO")
    .map((i) => i.message);

  const subtitle =
    light === "OK"
      ? "This data can be safely used."
      : light === "ATTENTION"
        ? "This data can be used, but should be reviewed."
        : "This data must NOT go any further.";

  return (
    <main className="mx-auto max-w-5xl p-6 space-y-8">
      {/* Caption */}
      <section className="space-y-2">
        <h1 className="text-4xl font-semibold">Full demo</h1>
        <p className="text-gray-600 max-w-3xl">
          This page lets you test how the system evaluates clinical data.
          Enter a few fields and see what happens when data is complete,
          incomplete, or inconsistent.
          The system checks the data, explains issues, and decides whether it can be used.
        </p>
      </section>

      {/* Demo */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Input */}
        <div className="rounded-2xl border p-5 space-y-4">
          <h2 className="text-lg font-semibold">Input data</h2>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div>
              <label className="text-xs text-gray-500">First name</label>
              <input
                className="mt-1 w-full rounded-xl border p-2 text-sm"
                value={form.first_name}
                onChange={(e) => onChange("first_name", e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs text-gray-500">Last name</label>
              <input
                className="mt-1 w-full rounded-xl border p-2 text-sm"
                value={form.last_name}
                onChange={(e) => onChange("last_name", e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs text-gray-500">
                Date of birth (YYYY-MM-DD)
              </label>
              <input
                className="mt-1 w-full rounded-xl border p-2 text-sm font-mono"
                value={form.date_of_birth}
                onChange={(e) => onChange("date_of_birth", e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs text-gray-500">Email</label>
              <input
                className="mt-1 w-full rounded-xl border p-2 text-sm"
                value={form.email}
                onChange={(e) => onChange("email", e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs text-gray-500">Smoker</label>
              <select
                className="mt-1 w-full rounded-xl border p-2 text-sm"
                value={form.smoker}
                onChange={(e) => onChange("smoker", e.target.value)}
              >
                <option value="yes">yes</option>
                <option value="no">no</option>
                <option value="maybe">unclear</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500">Notes</label>
            <textarea
              className="mt-1 w-full h-30 rounded-xl border p-2 text-sm"
              value={form.notes}
              onChange={(e) => onChange("notes", e.target.value)}
            />
          </div>
        </div>

        {/* Output */}
        <div className="space-y-4">
          <TrafficLight state={light} subtitle={subtitle} />

          <div className="rounded-2xl border p-5">
            <div className="text-sm font-semibold">Why</div>
            {reasons.length === 0 ? (
              <p className="mt-2 text-sm text-gray-600">
                No issues found.
              </p>
            ) : (
              <ul className="mt-2 space-y-2 text-sm text-gray-700">
                {reasons.map((r, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-gray-900" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
