import { ConfigForm } from "@/components/config-form";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 px-8 py-16 font-sans dark:bg-black">
      <main className="flex w-full flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Triage Skill Generator
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Build a personalized GitHub issue-triage agent: pick your repos,
            filters, and schedule — download a ready-to-run Claude Code skill.
          </p>
        </div>
        <ConfigForm />
      </main>
    </div>
  );
}
