# Triage Skill Generator

A web app that generates a personalized GitHub issue-triage agent. Fill in a form — which repos to watch, label filters, preferred languages, digest and schedule options — and download a ready-to-run bundle: a [Claude Code](https://claude.com/claude-code) skill plus a Python pipeline that fetches new issues, categorizes them with Claude, and delivers a daily digest of contributor-friendly issues.

The generated bundle is based on [triage-agent](https://github.com/jesse-reed-dev/triage-agent), a working triage pipeline this app parameterizes.

## Status

🚧 Early development — currently a fresh Next.js scaffold. Roadmap:

1. ✅ Scaffold + Vercel deploy
2. Config form UI
3. Validation (+ GitHub repo checks)
4. Generator core (templating)
5. Zip download
6. Generated SETUP.md
7. Postgres + Prisma
8. Auth (Clerk)
9. Saved-config CRUD
10. Tests
11. CI/CD
12. Polish + write-up

## Development

```bash
npm install
npm run dev     # http://localhost:3000
```

## Stack

Next.js (App Router, TypeScript) · Tailwind CSS · Prisma + Neon Postgres · Clerk · Vercel
