import React from "react";

export type LightState = "OK" | "ATTENTION" | "BLOCKED";

type Styles = { dot: string; text: string; ring: string };

function styles(state: LightState): Styles {
  if (state === "OK") {
    return { dot: "bg-green-500", text: "text-green-800", ring: "ring-green-200" };
  }
  if (state === "ATTENTION") {
    return { dot: "bg-amber-500", text: "text-amber-800", ring: "ring-amber-200" };
  }
  return { dot: "bg-red-500", text: "text-red-800", ring: "ring-red-200" };
}

export default function TrafficLight(props: { state: LightState; subtitle?: string }) {
  const { state, subtitle } = props;
  const c = styles(state);

  return (
    <div className={`rounded-2xl border p-5 ring-4 ${c.ring}`}>
      <div className="flex items-center gap-3">
        <span className={`h-4 w-4 rounded-full ${c.dot}`} />
        <div className={`text-2xl font-semibold ${c.text}`}>{state}</div>
      </div>
      {subtitle ? <div className="mt-1 text-sm text-gray-600">{subtitle}</div> : null}
    </div>
  );
}

