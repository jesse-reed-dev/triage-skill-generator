"use client";

import { Controller, useWatch, type Control } from "react-hook-form";
import { WEEKDAYS, type TriageConfig, type TriageConfigInput } from "@/lib/config-schema";

type ScheduleControl = Control<TriageConfigInput, unknown, TriageConfig>;

const FREQUENCIES = [
  { value: "daily", label: "Daily" },
  { value: "weekdays", label: "Weekdays (Mon-Fri)" },
  { value: "weekly", label: "Weekly" },
] as const;

export function SchedulePicker({ control }: { control: ScheduleControl }) {
  const frequency = useWatch({ control, name: "schedule.frequency" });

  return (
    <fieldset>
      <legend className="mb-1 block text-sm font-medium text-zinc-900 dark:text-zinc-100">
        Schedule
      </legend>
      <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">
        When the digest job runs.
      </p>
      <div className="flex flex-wrap items-start gap-4">
        <Controller
          control={control}
          name="schedule.frequency"
          render={({ field }) => (
            <div>
              <label htmlFor="schedule-frequency" className="sr-only">
                Frequency
              </label>
              <select
                id="schedule-frequency"
                value={field.value}
                onChange={(event) => field.onChange(event.target.value)}
                onBlur={field.onBlur}
                className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              >
                {FREQUENCIES.map((freq) => (
                  <option key={freq.value} value={freq.value}>
                    {freq.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        />

        <Controller
          control={control}
          name="schedule.time"
          render={({ field, fieldState }) => (
            <div>
              <label htmlFor="schedule-time" className="sr-only">
                Time
              </label>
              <input
                id="schedule-time"
                type="time"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                aria-invalid={!!fieldState.error}
              />
              {fieldState.error && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{fieldState.error.message}</p>
              )}
            </div>
          )}
        />

        {frequency === "weekly" && (
          <Controller
            control={control}
            name="schedule.weeklyDay"
            render={({ field, fieldState }) => (
              <div>
                <label htmlFor="schedule-weekly-day" className="sr-only">
                  Day of week
                </label>
                <select
                  id="schedule-weekly-day"
                  value={field.value ?? ""}
                  onChange={(event) => field.onChange(event.target.value)}
                  onBlur={field.onBlur}
                  className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  aria-invalid={!!fieldState.error}
                >
                  <option value="" disabled>
                    Day...
                  </option>
                  {WEEKDAYS.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
                {fieldState.error && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{fieldState.error.message}</p>
                )}
              </div>
            )}
          />
        )}
      </div>
    </fieldset>
  );
}
