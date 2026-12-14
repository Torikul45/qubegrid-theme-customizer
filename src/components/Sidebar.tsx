
"use client";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  "General",
  "Header",
  "Hero",
  "Featured Products",
  "Footer",
];

export default function Sidebar({
  activeTab,
  onTabChange,
}: SidebarProps) {
  return (
    <aside className="border-b border-slate-200 bg-white p-5 lg:border-b-0 lg:border-r">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Customization
      </p>

      <nav className="flex gap-2 overflow-x-auto lg:flex-col">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`whitespace-nowrap rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
              activeTab === tab
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>
    </aside>
  );
}
