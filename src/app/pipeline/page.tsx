function PipelineDiagram() {
  return (
    <section className="rounded-2xl border p-6 space-y-6">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">The pipeline (visual)</h2>
        <p className="text-sm text-gray-600">
          A simple, deterministic flow that turns messy clinic data into safe-to-use records.
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
        <span className="border-t border-dashed w-12 border-gray-400" />
        <span className="whitespace-nowrap">AI assist (optional)</span>
        <span className="border-t border-dashed w-12 border-gray-400" />
      </div>

      {/* Desktop */}
      <div className="hidden md:block">
        <div className="grid grid-cols-4 items-stretch gap-4">
          <div className="rounded-2xl border p-4 space-y-2">
            <div className="text-xs text-gray-500">STEP 1</div>
            <div className="font-semibold">Ingest</div>
            <p className="text-sm text-gray-600">
              Data arrives from forms, emails, calls, exports.
            </p>
          </div>

          <div className="rounded-2xl border p-4 space-y-2">
            <div className="text-xs text-gray-500">STEP 2</div>
            <div className="font-semibold">Normalize</div>
            <p className="text-sm text-gray-600">
              Clean formats and map fields into a consistent structure.
            </p>
          </div>

          <div className="rounded-2xl border p-4 space-y-2">
            <div className="text-xs text-gray-500">STEP 3</div>
            <div className="font-semibold">Validate</div>
            <p className="text-sm text-gray-600">
              Check required fields and plausibility rules.
            </p>
          </div>

          <div className="rounded-2xl border p-4 space-y-2">
            <div className="text-xs text-gray-500">STEP 4</div>
            <div className="font-semibold">Trust gate</div>
            <p className="text-sm text-gray-600">
              Decide if the record can move forward, with clear reasons.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border p-4">
          <div className="text-sm font-semibold">Outcome</div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              OK
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              ATTENTION
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              BLOCKED
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Only records that pass the trust gate can be used downstream.
          </p>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden space-y-3">
        {[
          { step: "STEP 1", title: "Ingest", desc: "Data arrives from forms, emails, calls, exports." },
          { step: "STEP 2", title: "Normalize", desc: "Clean formats and map fields into a consistent structure." },
          { step: "STEP 3", title: "Validate", desc: "Check required fields and plausibility rules." },
          { step: "STEP 4", title: "Trust gate", desc: "Decide if the record can move forward, with clear reasons." },
        ].map((s, idx) => (
          <div key={idx} className="rounded-2xl border p-4 space-y-2">
            <div className="text-xs text-gray-500">{s.step}</div>
            <div className="font-semibold">{s.title}</div>
            <p className="text-sm text-gray-600">{s.desc}</p>
            {idx === 1 ? (
              <div className="text-xs text-gray-500 pt-1">AI assist (optional)</div>
            ) : null}
          </div>
        ))}

        <div className="rounded-2xl border p-4">
          <div className="text-sm font-semibold">Outcome</div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              <span className="text-sm">OK</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <span className="text-sm">ATTENTION</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <span className="text-sm">BLOCKED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PipelinePage() {
  return (
    <main className="mx-auto max-w-5xl p-6 space-y-8">
      {/* Caption */}
      <section className="space-y-2">
        <h1 className="text-4xl font-semibold">How it works</h1>
        <p className="text-gray-600 max-w-3xl">
          Clinical data is often messy. This system turns it into something safe to use.
          It follows a simple flow: clean the data, check it, and then decide whether it can move forward.
          AI can help understand messy input, but it does not make the final decision.
          The final decision is based on clear validation rules and a trust gate.
        </p>
        <p className="text-sm text-gray-500 max-w-3xl">
          Below is the same process shown step-by-step, using plain language.
        </p>
      </section>

      {/* Diagram */}
      <PipelineDiagram />

      {/* Transformer section */}
      <section className="rounded-2xl border p-6 space-y-4">
        <h2 className="text-lg font-semibold">Where the Transformer fits (AI assist)</h2>
        <p className="text-sm text-gray-600 max-w-3xl">
          In real clinics, some input arrives as free text (emails, call notes, chat messages).
          A Transformer model can help extract structured fields from that text.
        </p>

        <div className="rounded-2xl border p-4">
          <div className="text-sm font-semibold">Important</div>
          <p className="text-sm text-gray-600 mt-1">
            The AI does not decide if the data is safe. It only helps convert messy input into structured fields.
            The <strong>validation rules</strong> and the <strong>trust gate</strong> decide what is allowed.
          </p>
        </div>
      </section>
    </main>
  );
}
