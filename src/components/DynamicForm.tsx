
"use client";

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

export default function DynamicForm({
  fields,
  onChange,
}: DynamicFormProps) {
  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <div key={field.name}>
          <label className="mb-2 block text-sm font-medium">
            {field.label}
          </label>

          {field.type === "textarea" ? (
            <textarea
              value={String(field.value)}
              placeholder={field.placeholder}
              onChange={(e) => onChange(field.name, e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          ) : field.type === "select" ? (
            <select
              value={String(field.value)}
              onChange={(e) => onChange(field.name, e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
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
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          )}
        </div>
      ))}
    </div>
  );
}
