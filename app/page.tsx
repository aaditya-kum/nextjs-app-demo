import Link from "next/link";

const features = [
  ["Secure login", "Passwords are hashed and sessions use httpOnly cookies."],
  ["Private dashboard", "Only signed-in users can open it."],
  ["Built with Next.js", "Pages and APIs live in one project."],
];

export default function Home() {
  return (
    <main className="min-h-screen bg-emerald-950 text-white">
      <div className="mx-auto max-w-5xl px-6">
        <nav className="flex items-center justify-between py-6">
          <span className="text-lg font-bold">MyApp</span>
          <Link href="/login" className="hover:underline">
            Login
          </Link>
        </nav>

        <section className="py-20">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-6xl">
            Your work, saved to your own account
          </h1>
          <p className="mt-5 max-w-lg text-emerald-100">
            Create an account and open your dashboard from anywhere.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-block rounded-md bg-amber-300 px-6 py-3 font-semibold text-emerald-950 hover:bg-amber-200"
          >
            Create account
          </Link>
        </section>

        <ul className="grid gap-8 border-t border-emerald-800 py-10 sm:grid-cols-3">
          {features.map(([title, text]) => (
            <li key={title}>
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-emerald-200">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
