export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-6 px-8 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Triage Skill Generator
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Build a personalized GitHub issue-triage agent: pick your repos,
          filters, and schedule — download a ready-to-run Claude Code skill.
        </p>
        <p className="text-sm text-zinc-500 dark:text-zinc-500">
          🚧 Under construction — the config form lands in Phase&nbsp;2.
        </p>
      </main>
    </div>
  );
}
