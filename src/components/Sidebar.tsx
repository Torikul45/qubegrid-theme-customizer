
"use client";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

const tabs = [
  "General",
  "Header",
  "Hero",
  "Featured Products",
  "Footer",
];

const tabIcons: Record<string, string> = {
  General: "G",
  Header: "H",
  Hero: "B",
  "Featured Products": "P",
  Footer: "F",
};

export default function Sidebar({
  activeTab,
  onTabChange,
  isCollapsed,
  onToggle,
}: SidebarProps) {
  return (
    <aside
      className={`border-b border-slate-200 bg-white p-5 transition-all duration-300 lg:border-b-0 lg:border-r ${
        isCollapsed ? "lg:px-3" : ""
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        {!isCollapsed && (
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Customization
          </p>
        )}

        <button
          type="button"
          onClick={onToggle}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 lg:block"
        >
          {isCollapsed ? "→" : "←"}
        </button>
      </div>

      <nav className="flex gap-2 overflow-x-auto lg:flex-col">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            title={tab}
            onClick={() => onTabChange(tab)}
            className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
              activeTab === tab
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-600 hover:bg-slate-100"
            } ${isCollapsed ? "lg:justify-center lg:px-2" : ""}`}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-bold">
              {tabIcons[tab]}
            </span>

            <span className={isCollapsed ? "lg:hidden" : ""}>
              {tab}
            </span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
