import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl p-6 space-y-8">
      {/* Caption */}
      <section className="space-y-2">
        <h1 className="text-4xl font-semibold tracking-tight">
          Clinical Data Quality Gate
        </h1>
        <p className="text-gray-700 max-w-3xl">
          A common problem in medical and dental clinics is data quality.
          Records are often incomplete, inconsistent, or simply wrong.
          Small data errors can lead to big operational and clinical issues.
          This project shows a simple way to stop bad data before it is used.
        </p>

        <p className="text-sm text-gray-500 max-w-3xl">
          Below is a simple example. Then you can explore more cases, try the live demo, or see how it works.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          <Link
            className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50"
            href="/examples"
          >
            See examples
          </Link>
          <Link
            className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50"
            href="/demo"
          >
            Full demo
          </Link>
          <Link
            className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50"
            href="/pipeline"
          >
            How it works
          </Link>
        </div>
      </section>

      {/* Problem → Treatment → Solution */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border p-5">
          <div className="text-xs text-gray-500">PROBLEM</div>
          <div className="mt-1 text-lg font-semibold">Bad data</div>
          <p className="mt-2 text-sm text-gray-600">
            Clinic data often arrives with missing fields, inconsistent formats,
            duplicates, or impossible values.
          </p>
        </div>

        <div className="rounded-2xl border p-5">
          <div className="text-xs text-gray-500">TREATMENT</div>
          <div className="mt-1 text-lg font-semibold">Check and clean</div>
          <p className="mt-2 text-sm text-gray-600">
            Records are normalized and validated. When something is unclear, it is flagged.
            When something is wrong, it is stopped.
          </p>
        </div>

        <div className="rounded-2xl border p-5">
          <div className="text-xs text-gray-500">SOLUTION</div>
          <div className="mt-1 text-lg font-semibold">
            Only reliable data moves forward
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Trustworthy data is allowed into analytics and automation.
            Untrusted data is blocked with clear reasons.
          </p>
        </div>
      </section>

      {/* Static example box */}
      <section className="rounded-2xl border p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold">A simple example</h2>
          <p className="text-sm text-gray-600 max-w-3xl">
            One common issue is an impossible value (for example, a date of birth in the future).
            This single mistake is enough to make a record unreliable.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Bad input */}
          <div className="rounded-2xl border p-4">
            <div className="text-sm font-semibold mb-2">Bad input</div>

            <div className="font-mono text-sm space-y-2">
              <div className="flex items-center justify-between rounded-xl border px-3 py-2">
                <span className="text-gray-500">first_name</span>
                <span>Giulia</span>
              </div>

              <div className="flex items-center justify-between rounded-xl border px-3 py-2">
                <span className="text-gray-500">last_name</span>
                <span>Bianchi</span>
              </div>

              {/* Highlighted wrong field */}
              <div className="flex items-center justify-between rounded-xl border border-red-300 bg-red-50 px-3 py-2">
                <span className="text-red-700">date_of_birth</span>
                <span className="text-red-700 font-semibold">2099-01-01</span>
              </div>

              <div className="flex items-center justify-between rounded-xl border px-3 py-2">
                <span className="text-gray-500">email</span>
                <span>giulia@email.com</span>
              </div>
            </div>

            <p className="mt-3 text-xs text-red-700">
              Problem: date of birth is in the future.
            </p>
          </div>

          {/* Outcome */}
          <div className="rounded-2xl border p-4 space-y-3">
            <div className="text-sm font-semibold">System outcome</div>

            <div className="rounded-2xl border p-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="font-semibold text-red-800">BLOCKED</span>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                The record is stopped and cannot be used downstream.
                The system explains what is wrong, so it can be fixed quickly.
              </p>
            </div>

            <p className="text-sm text-gray-600">
              Want to try it live? Open the <Link className="underline" href="/demo">full demo</Link>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
