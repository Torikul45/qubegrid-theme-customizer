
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

const tabIcons: Record<string, React.ReactNode> = {
  General: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 1.7-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V20h-2.4v-.2a1.7 1.7 0 0 0-1.03-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06-1.7-1.7.06-.06A1.7 1.7 0 0 0 8.4 15a1.7 1.7 0 0 0-1.56-1.03H6v-2.4h.84A1.7 1.7 0 0 0 8.4 10a1.7 1.7 0 0 0-.34-1.88L8 8.06l1.7-1.7.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 12.67 5.2V5h2.4v.2a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.7 1.7-.06.06A1.7 1.7 0 0 0 19.4 10a1.7 1.7 0 0 0 1.56 1.03h.2v2.4h-.2A1.7 1.7 0 0 0 19.4 15Z" />
    </svg>
  ),
  Header: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
    </svg>
  ),
  Hero: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 16l3-3 2 2 3-4 3 5M8 8h.01" />
    </svg>
  ),
  "Featured Products": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" />
    </svg>
  ),
  Footer: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M4 5h16M4 10h16M4 15h10M4 19h7" />
    </svg>
  ),
};

export default function Sidebar({
  activeTab,
  onTabChange,
  isCollapsed,
  onToggle,
}: SidebarProps) {
  return (
    <aside
      className={`border-b border-slate-200 bg-white p-5 transition-all duration-300 ease-in-out lg:border-b-0 lg:border-r lg:border-slate-200 ${
        isCollapsed ? "lg:px-3" : ""
      }`}
    >
      <div className="mb-5 flex items-center justify-between">
        {!isCollapsed && (
          <div className="animate-in fade-in duration-300">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Workspace
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              Customization
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onToggle}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-all duration-300 ease-out hover:scale-105 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95 lg:flex"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`h-4 w-4 transition-transform duration-300 ease-in-out ${
              isCollapsed ? "rotate-180" : ""
            }`}
          >
            <path d="m14 18-6-6 6-6" />
          </svg>
        </button>
      </div>

      <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;

          return (
            <button
              key={tab}
              type="button"
              title={tab}
              aria-current={isActive ? "page" : undefined}
              onClick={() => onTabChange(tab)}
              className={`group relative flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-3 text-left text-sm font-medium transition-all duration-300 ease-out hover:translate-x-1 hover:shadow-sm active:scale-[0.98] ${
                isActive
                  ? "bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              } ${isCollapsed ? "lg:justify-center lg:px-2 lg:hover:translate-x-0" : ""}`}
            >
              {isActive && (
                <span className="absolute bottom-2 left-0 top-2 w-1 animate-in fade-in rounded-r-full bg-indigo-600 duration-300" />
              )}

              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-700"
                }`}
              >
                {tabIcons[tab]}
              </span>

              <span className={isCollapsed ? "lg:hidden" : ""}>
                {tab}
              </span>

              {isActive && !isCollapsed && (
                <span className="ml-auto h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-600" />
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
