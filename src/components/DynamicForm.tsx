
"use client";

import { useState } from "react";

export interface FormField {
  name: string;
  label: string;
  type: "text" | "number" | "color" | "textarea" | "select";
  value: string | number;
  placeholder?: string;
  options?: string[];
}

interface DynamicFormProps {
  fields: FormField[];
  onChange: (name: string, value: string) => void;
}

export default function DynamicForm({ fields, onChange }: DynamicFormProps) {
  const [openColors, setOpenColors] = useState<Record<string, boolean>>({});
  const [hexInputs, setHexInputs] = useState<Record<string, string>>({});

  const presetColors = [
    "#6366F1",
    "#0F172A",
    "#0D9488",
    "#E11D48",
    "#F59E0B",
    "#7C3AED",
  ];

  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <div key={field.name}>
          {field.type === "color" ? (
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="h-11 w-11 rounded-xl border border-slate-200 shadow-inner"
                    style={{ backgroundColor: String(field.value) }}
                  />

                  <div>
                    <label className="block text-sm font-semibold text-slate-800">
                      {field.label}
                    </label>
                    <p className="text-xs text-slate-500">
                      {String(field.value).toUpperCase()}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setOpenColors((prev) => ({
                      ...prev,
                      [field.name]: !prev[field.name],
                    }))
                  }
                  aria-label={`Customize ${field.label}`}
                  aria-expanded={!!openColors[field.name]}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                    openColors[field.name]
                      ? "border-indigo-200 bg-indigo-50 text-indigo-600"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 2.94-.08-.02a1.7 1.7 0 0 0-1.75.4l-.06.06h-3.4l-.06-.08a1.7 1.7 0 0 0-1.75-.4l-.08.02-1.7-2.94.06-.06A1.7 1.7 0 0 0 9.6 15l-.08-.06v-3.4l.08-.06a1.7 1.7 0 0 0-.4-1.75l-.06-.08 1.7-2.94.08.02a1.7 1.7 0 0 0 1.75-.4l.06-.06h3.4l.06.08a1.7 1.7 0 0 0 1.75.4l.08-.02 1.7 2.94-.06.06a1.7 1.7 0 0 0-.34 1.88l.08.06v3.4z" />
                  </svg>
                </button>
              </div>

              {/* Smooth color panel animation */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  openColors[field.name]
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="mt-4 space-y-4 border-t border-slate-100 pt-4">
                    <div>
                      <label className="mb-2 block text-xs font-semibold text-slate-600">
                        Choose Color
                      </label>

                      <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-2">
                        <input
                          type="color"
                          value={String(field.value)}
                          onChange={(e) => {
                            onChange(field.name, e.target.value);
                            setHexInputs((prev) => ({
                              ...prev,
                              [field.name]: e.target.value.toUpperCase(),
                            }));
                          }}
                          className="h-10 w-12 cursor-pointer rounded-md border-0 bg-transparent"
                        />

                        <span className="text-sm font-medium text-slate-700">
                          Pick your preferred color
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-slate-600">
                        HEX Color Code
                      </label>

                      <input
                        type="text"
                        value={
                          hexInputs[field.name] ??
                          String(field.value).toUpperCase()
                        }
                        onChange={(e) => {
                          let value = e.target.value.toUpperCase();

                          if (!value.startsWith("#")) {
                            value = "#" + value.replace(/#/g, "");
                          }

                          if (/^#[0-9A-F]{0,6}$/.test(value)) {
                            setHexInputs((prev) => ({
                              ...prev,
                              [field.name]: value,
                            }));

                            if (/^#[0-9A-F]{6}$/.test(value)) {
                              onChange(field.name, value);
                            }
                          }
                        }}
                        onBlur={() => {
                          const value = hexInputs[field.name];

                          if (!value || !/^#[0-9A-F]{6}$/.test(value)) {
                            setHexInputs((prev) => ({
                              ...prev,
                              [field.name]: String(field.value).toUpperCase(),
                            }));
                          }
                        }}
                        placeholder="#6366F1"
                        maxLength={7}
                        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 font-mono text-sm uppercase outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                      />

                      <p className="mt-1 text-xs text-slate-400">
                        Enter a 6-digit HEX color code.
                      </p>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-slate-600">
                        Preset Colors
                      </label>

                      <div className="flex flex-wrap gap-3">
                        {presetColors.map((color) => {
                          const isSelected =
                            String(field.value).toUpperCase() === color;

                          return (
                            <button
                              key={color}
                              type="button"
                              aria-label={`Select ${color}`}
                              aria-pressed={isSelected}
                              title={color}
                              onClick={() => {
                                onChange(field.name, color);
                                setHexInputs((prev) => ({
                                  ...prev,
                                  [field.name]: color,
                                }));
                              }}
                              className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white shadow ring-1 transition hover:scale-110 ${
                                isSelected
                                  ? "ring-indigo-500 ring-offset-2"
                                  : "ring-slate-200"
                              }`}
                              style={{ backgroundColor: color }}
                            >
                              {isSelected && (
                                <svg
                                  width="15"
                                  height="15"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="white"
                                  strokeWidth="3"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="m5 12 4 4L19 6" />
                                </svg>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <label className="mb-2 block text-sm font-medium text-slate-800">
                {field.label}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  value={String(field.value)}
                  placeholder={field.placeholder}
                  onChange={(e) => onChange(field.name, e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              ) : field.type === "select" ? (
                <select
                  value={String(field.value)}
                  onChange={(e) => onChange(field.name, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                >
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  value={field.value}
                  placeholder={field.placeholder}
                  onChange={(e) => onChange(field.name, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
}
