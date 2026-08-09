"use client";

import { useState } from "react";
import { useForm, useWatch, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  configSchema,
  defaultTriageConfig,
  LANGUAGE_OPTIONS,
  type TriageConfig,
  type TriageConfigInput,
} from "@/lib/config-schema";
import { RepoListInput } from "./repo-list-input";
import { LabelFilterInput } from "./label-filter-input";
import { SchedulePicker } from "./schedule-picker";

const inputClass =
  "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
const labelClass = "mb-1 block text-sm font-medium text-zinc-900 dark:text-zinc-100";
const helpClass = "mb-2 text-sm text-zinc-500 dark:text-zinc-400";
const errorClass = "mt-1 text-sm text-red-600 dark:text-red-400";

export function ConfigForm() {
  const [submitted, setSubmitted] = useState<TriageConfig | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TriageConfigInput, unknown, TriageConfig>({
    resolver: zodResolver(configSchema),
    defaultValues: defaultTriageConfig,
    mode: "onBlur",
  });

  const emailEnabled = useWatch({ control, name: "digest.email.enabled" });

  function onSubmit(config: TriageConfig) {
    // No backend yet (Phase 5 wires up /api/generate + the zip download) —
    // for now, prove the form produces a valid, schema-shaped config.
    console.log("Parsed triage config:", config);
    setSubmitted(config);
  }

  return (
    <div className="w-full max-w-2xl">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
        <div>
          <label htmlFor="skillName" className={labelClass}>
            Skill name
          </label>
          <p className={helpClass}>
            Used for the zip filename, the systemd unit, and the SKILL.md name.
          </p>
          <input
            id="skillName"
            type="text"
            placeholder="my-issue-triage"
            className={inputClass}
            aria-invalid={!!errors.skillName}
            {...register("skillName")}
          />
          {errors.skillName && <p className={errorClass}>{errors.skillName.message}</p>}
        </div>

        <RepoListInput control={control} name="repos" />
        {errors.repos && <p className={errorClass}>{errors.repos.message}</p>}

        <LabelFilterInput
          control={control}
          name="labelFilters.include"
          label="Include labels"
          helpText="Only keep issues with at least one of these labels. Leave empty to include all."
          placeholder="good first issue"
        />

        <LabelFilterInput
          control={control}
          name="labelFilters.exclude"
          label="Exclude labels"
          helpText="Drop issues with any of these labels, even if they match an include label."
          placeholder="wontfix"
        />

        <div>
          <span className={labelClass}>Languages</span>
          <p className={helpClass}>Gives the categorizer stack context. Optional.</p>
          <Controller
            control={control}
            name="languages"
            render={({ field }) => (
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {LANGUAGE_OPTIONS.map((lang) => {
                  const checked = field.value?.includes(lang) ?? false;
                  return (
                    <label
                      key={lang}
                      className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(event) => {
                          const current = field.value ?? [];
                          field.onChange(
                            event.target.checked
                              ? [...current, lang]
                              : current.filter((value) => value !== lang),
                          );
                        }}
                        className="h-4 w-4 rounded border-zinc-300 dark:border-zinc-700"
                      />
                      {lang}
                    </label>
                  );
                })}
              </div>
            )}
          />
        </div>

        <div>
          <label htmlFor="maxIssuesPerRepo" className={labelClass}>
            Max issues per repo
          </label>
          <p className={helpClass}>Cap on how many open issues are fetched per repo per run.</p>
          <input
            id="maxIssuesPerRepo"
            type="number"
            min={1}
            max={50}
            className={`${inputClass} max-w-[10ch]`}
            aria-invalid={!!errors.maxIssuesPerRepo}
            {...register("maxIssuesPerRepo", { valueAsNumber: true })}
          />
          {errors.maxIssuesPerRepo && <p className={errorClass}>{errors.maxIssuesPerRepo.message}</p>}
        </div>

        <div>
          <label htmlFor="keepDays" className={labelClass}>
            Digest retention (days)
          </label>
          <p className={helpClass}>How long seen issues are remembered before re-surfacing.</p>
          <input
            id="keepDays"
            type="number"
            min={1}
            max={365}
            className={`${inputClass} max-w-[10ch]`}
            aria-invalid={!!errors.digest?.keepDays}
            {...register("digest.keepDays", { valueAsNumber: true })}
          />
          {errors.digest?.keepDays && <p className={errorClass}>{errors.digest.keepDays.message}</p>}
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-zinc-300 dark:border-zinc-700"
              {...register("digest.email.enabled")}
            />
            Email me the digest
          </label>
          {emailEnabled && (
            <div className="mt-2">
              <label htmlFor="digestEmail" className="sr-only">
                Recipient email
              </label>
              <input
                id="digestEmail"
                type="email"
                placeholder="you@example.com"
                className={inputClass}
                aria-invalid={!!errors.digest?.email?.to}
                {...register("digest.email.to")}
              />
              {errors.digest?.email?.to && (
                <p className={errorClass}>{errors.digest.email.to.message}</p>
              )}
            </div>
          )}
        </div>

        <SchedulePicker control={control} />

        <button
          type="submit"
          disabled={isSubmitting}
          className="self-start rounded-md bg-black px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          {isSubmitting ? "Checking..." : "Preview config"}
        </button>
      </form>

      {submitted && (
        <div className="mt-8">
          <h2 className="mb-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Parsed config (download comes in a later phase)
          </h2>
          <pre className="overflow-x-auto rounded-md bg-zinc-100 p-4 text-xs text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
