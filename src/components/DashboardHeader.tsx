
interface DashboardHeaderProps {
  onSave?: () => void;
  onDiscard?: () => void;
}

export default function DashboardHeader({
  onSave,
  onDiscard,
}: DashboardHeaderProps) {
  return (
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
          onClick={onSave}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          Save Changes
        </button>
      </div>
    </header>
  );
}
