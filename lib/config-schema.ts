import { z } from "zod";

/**
 * Single source of truth for a triage-skill config: the form, the API
 * route, the DB `data` JSON column, and the generator all validate
 * against this schema.
 */

export const SKILL_NAME_REGEX = /^[a-z][a-z0-9-]{1,38}[a-z0-9]$/;
const REPO_REGEX = /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\/[A-Za-z0-9._-]+$/;
const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

export const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export const LANGUAGE_OPTIONS = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Go",
  "Rust",
  "Java",
  "C++",
  "C#",
  "Ruby",
  "PHP",
  "Swift",
  "Kotlin",
] as const;

export const skillNameSchema = z
  .string()
  .trim()
  .regex(
    SKILL_NAME_REGEX,
    "Lowercase letters, numbers, and hyphens only; must start with a letter and be 3-40 characters",
  );

export const repoSchema = z
  .string()
  .trim()
  .regex(REPO_REGEX, 'Must look like "owner/name"');

export const configSchema = z
  .object({
    skillName: skillNameSchema,
    repos: z
      .array(repoSchema)
      .min(1, "Add at least one repo")
      .max(50, "50 repos max"),
    labelFilters: z.object({
      include: z.array(z.string().trim().min(1)).default([]),
      exclude: z.array(z.string().trim().min(1)).default([]),
    }),
    languages: z.array(z.string()).default([]),
    maxIssuesPerRepo: z.coerce.number().int().min(1).max(50).default(20),
    digest: z.object({
      keepDays: z.coerce.number().int().min(1).max(365).default(90),
      email: z
        .object({
          enabled: z.boolean().default(false),
          to: z.string().trim().email().optional().or(z.literal("")),
        })
        .refine((email) => !email.enabled || !!email.to, {
          message: "Recipient email is required when email digests are on",
          path: ["to"],
        }),
    }),
    schedule: z
      .object({
        frequency: z.enum(["daily", "weekdays", "weekly"]),
        time: z.string().regex(TIME_REGEX, "Use 24-hour HH:MM"),
        weeklyDay: z.enum(WEEKDAYS).optional(),
      })
      .refine((schedule) => schedule.frequency !== "weekly" || !!schedule.weeklyDay, {
        message: "Pick a day for weekly runs",
        path: ["weeklyDay"],
      }),
  })
  .strict();

/** Output shape: what the generator/API/DB consume — all defaults applied. */
export type TriageConfig = z.output<typeof configSchema>;
/** Input shape: what react-hook-form manages before zod fills in defaults. */
export type TriageConfigInput = z.input<typeof configSchema>;

export const defaultTriageConfig: TriageConfig = {
  skillName: "",
  repos: [],
  labelFilters: { include: [], exclude: [] },
  languages: [],
  maxIssuesPerRepo: 20,
  digest: { keepDays: 90, email: { enabled: false, to: "" } },
  schedule: { frequency: "daily", time: "09:00" },
};
