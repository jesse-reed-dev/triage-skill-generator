"use client";

import { useState } from "react";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

function parseRepoLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function RepoListInput<T extends FieldValues>({
  control,
  name,
}: {
  control: Control<T>;
  name: FieldPath<T>;
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <RepoTextarea
          value={(field.value as string[] | undefined) ?? []}
          onChange={(repos) => field.onChange(repos)}
          onBlur={field.onBlur}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}

function RepoTextarea({
  value,
  onChange,
  onBlur,
  error,
}: {
  value: string[];
  onChange: (repos: string[]) => void;
  onBlur: () => void;
  error?: string;
}) {
  // The textarea shows raw, in-progress text (blank lines, partial
  // "owner/" entries) — the parsed array is only what's reported upstream.
  const [text, setText] = useState(value.join("\n"));

  // Resync from outside changes (e.g. a form reset) without an effect: if
  // the parsed value no longer matches what's on screen, and we're not the
  // ones who just changed it, adjust `text` directly during render.
  const [lastSeenValue, setLastSeenValue] = useState(value);
  if (value !== lastSeenValue && parseRepoLines(text).join("\n") !== value.join("\n")) {
    setLastSeenValue(value);
    setText(value.join("\n"));
  } else if (value !== lastSeenValue) {
    setLastSeenValue(value);
  }

  return (
    <div>
      <label htmlFor="repos" className="mb-1 block text-sm font-medium text-zinc-900 dark:text-zinc-100">
        Repos to watch
      </label>
      <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">
        One <code>owner/name</code> per line.
      </p>
      <textarea
        id="repos"
        rows={6}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          onChange(parseRepoLines(event.target.value));
        }}
        onBlur={onBlur}
        placeholder={"facebook/react\nvercel/next.js"}
        className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 font-mono text-sm text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        aria-invalid={!!error}
      />
      {error && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
