
"use client";

import { useEffect, useState } from "react";

interface DashboardHeaderProps {
  onSave?: () => void | Promise<void>;
  onDiscard?: () => void;
}

interface ToastMessage {
  type: "success" | "error";
  message: string;
}

export default function DashboardHeader({
  onSave,
  onDiscard,
}: DashboardHeaderProps) {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  const handleSaveClick = async () => {
    if (!onSave || isSaving) return;

    setIsSaving(true);
    setToast(null);

    try {
      await onSave();
      setToast({
        type: "success",
        message: "Settings saved successfully!",
      });
    } catch {
      setToast({
        type: "error",
        message: "Unable to save settings. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
        <div>
          <h1 className="text-xl font-bold text-indigo-600">
            QubeGrid
          </h1>
          <p className="text-xs text-slate-500">
            Theme Customizer
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onDiscard}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Discard Changes
          </button>

          <button
            type="button"
            onClick={handleSaveClick}
            disabled={isSaving}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </header>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-5 top-20 z-50 flex items-center gap-3 rounded-xl border px-5 py-4 shadow-lg transition-all duration-300 ${
            toast.type === "success"
              ? "border-green-200 bg-white text-green-700"
              : "border-red-200 bg-white text-red-700"
          }`}
        >
          <span className="text-lg">
            {toast.type === "success" ? "✓" : "!"}
          </span>

          <p className="text-sm font-medium">
            {toast.message}
          </p>

          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Close notification"
            className="ml-2 text-slate-400 transition hover:text-slate-700"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}
