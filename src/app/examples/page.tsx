import TrafficLight from "@/components/TrafficLight";

<section className="space-y-2">
  <h1 className="text-4xl font-semibold">Examples of bad clinical data</h1>
  <p className="text-gray-600 max-w-3xl">
    In medical and dental clinics, data often comes from many sources and many people.
    It is frequently incomplete, inconsistent, or simply wrong.
    Small data errors can lead to big operational and clinical problems.
    This is why data must be checked and trusted before it is used.
  </p>

  <p className="text-sm text-gray-500 max-w-3xl">
    Below are a few realistic examples showing how these data problems appear in everyday clinic records.
  </p>
</section>

type Example = {
  id: string;
  state: "OK" | "ATTENTION" | "BLOCKED";
  title: string;
  raw: Record<string, unknown>;
  explanation: string;
  outcome: string;
};

const EXAMPLES: Example[] = [
  {
    id: "ex-1",
    state: "BLOCKED",
    title: "Impossible date of birth",
    raw: {
      first_name: "Giulia",
      last_name: "Bianchi",
      date_of_birth: "2099-01-01",
      email: "giulia@@mail.com",
    },
    explanation:
      "The date of birth is in the future and the email format is invalid. This data cannot be trusted.",
    outcome:
      "The system blocks this record and prevents it from being used downstream.",
  },
  {
    id: "ex-2",
    state: "ATTENTION",
    title: "Unclear smoking status",
    raw: {
      first_name: "Marco",
      last_name: "Rossi",
      date_of_birth: "1987-03-12",
      smoker: "maybe",
    },
    explanation:
      "Smoking status is present but unclear. This may affect clinical decisions.",
    outcome:
      "The data can be used, but the system flags it for human review.",
  },
  {
    id: "ex-3",
    state: "OK",
    title: "Clean and complete record",
    raw: {
      first_name: "Laura",
      last_name: "Verdi",
      date_of_birth: "1990-08-07",
      email: "laura.verdi@email.com",
      smoker: "no",
    },
    explanation:
      "All required fields are present and values are plausible.",
    outcome:
      "The system allows this data to be used without restrictions.",
  },
];

export default function ExamplesPage() {
  return (
    <main className="mx-auto max-w-5xl p-6 space-y-8">
      <section className="space-y-2">
        <h1 className="text-4xl font-semibold">Examples of bad clinical data</h1>
        <p className="text-gray-600 max-w-3xl">
          Realistic examples showing why clinical data must be checked before it
          is used in analytics or automation.
        </p>
      </section>

      <section className="space-y-6">
        {EXAMPLES.map((ex) => (
          <div key={ex.id} className="rounded-2xl border p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">{ex.title}</h2>
              </div>
              <TrafficLight
                state={ex.state}
                subtitle={
                  ex.state === "OK"
                    ? "Safe to use"
                    : ex.state === "ATTENTION"
                      ? "Review suggested"
                      : "Use blocked"
                }
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <div className="text-sm font-semibold mb-1">Raw data</div>
                <pre className="rounded-xl border p-3 text-sm overflow-auto">
                  {JSON.stringify(ex.raw, null, 2)}
                </pre>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-sm font-semibold">Why this is a problem</div>
                  <p className="text-sm text-gray-600">{ex.explanation}</p>
                </div>
                <div>
                  <div className="text-sm font-semibold">System outcome</div>
                  <p className="text-sm text-gray-600">{ex.outcome}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
