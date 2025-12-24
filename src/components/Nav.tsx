import Link from "next/link";

const items = [
  { href: "/", label: "Home" },
  { href: "/examples", label: "Examples" },
  { href: "/demo", label: "Full demo" },
  { href: "/pipeline", label: "How it works" },
];

export default function Nav() {
  return (
    <header className="border-b">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold">
          Clinical Data Quality Gate
        </Link>

        <nav className="flex gap-4 text-sm text-gray-600">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="hover:text-gray-900">
              {i.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

