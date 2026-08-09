"use client";

import { useState, type KeyboardEvent } from "react";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

export function LabelFilterInput<T extends FieldValues>({
  control,
  name,
  label,
  helpText,
  placeholder,
}: {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  helpText: string;
  placeholder?: string;
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TagInput
          value={(field.value as string[] | undefined) ?? []}
          onChange={field.onChange}
          onBlur={field.onBlur}
          label={label}
          helpText={helpText}
          placeholder={placeholder}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}

function TagInput({
  value,
  onChange,
  onBlur,
  label,
  helpText,
  placeholder,
  error,
}: {
  value: string[];
  onChange: (tags: string[]) => void;
  onBlur: () => void;
  label: string;
  helpText: string;
  placeholder?: string;
  error?: string;
}) {
  const [draft, setDraft] = useState("");
  const inputId = `tag-input-${label.replace(/\s+/g, "-").toLowerCase()}`;

  function commitDraft() {
    const tag = draft.trim();
    if (tag && !value.includes(tag)) {
      onChange([...value, tag]);
    }
    setDraft("");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      commitDraft();
    } else if (event.key === "Backspace" && draft === "" && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  }

  function removeTag(tag: string) {
    onChange(value.filter((existing) => existing !== tag));
  }

  return (
    <div>
      <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-zinc-900 dark:text-zinc-100">
        {label}
      </label>
      <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">{helpText}</p>
      <div
        className="flex flex-wrap items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-2 py-1.5 focus-within:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900"
        onClick={() => document.getElementById(inputId)?.focus()}
      >
        {value.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-1 rounded bg-zinc-100 px-2 py-0.5 text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
          >
            {tag}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                removeTag(tag);
              }}
              aria-label={`Remove ${tag}`}
              className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              &times;
            </button>
          </span>
        ))}
        <input
          id={inputId}
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            commitDraft();
            onBlur();
          }}
          placeholder={value.length === 0 ? placeholder : undefined}
          className="min-w-[8ch] flex-1 bg-transparent py-0.5 text-sm text-zinc-900 focus:outline-none dark:text-zinc-100"
          aria-invalid={!!error}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
