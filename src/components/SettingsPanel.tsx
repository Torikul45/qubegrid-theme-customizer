
interface SettingsPanelProps {
  activeTab: string;
  children: React.ReactNode;
}

export default function SettingsPanel({
  activeTab,
  children,
}: SettingsPanelProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">
          {activeTab} Settings
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Customize your store&apos;s {activeTab.toLowerCase()} section.
        </p>
      </div>

      {children}
    </section>
  );
}
