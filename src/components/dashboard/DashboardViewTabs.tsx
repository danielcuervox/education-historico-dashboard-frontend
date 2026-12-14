export type DashboardView = "education" | "ortopalma";

interface DashboardViewTabsProps {
  value: DashboardView;
  onChange: (view: DashboardView) => void;
}

const TABS: { id: DashboardView; label: string }[] = [
  { id: "education", label: "Education" },
  { id: "ortopalma", label: "Ortopalma" },
];

export function DashboardViewTabs({ value, onChange }: DashboardViewTabsProps) {
  return (
    <div
      className="border-b border-neutral-800 bg-black"
      role="tablist"
      aria-label="Seleccionar dashboard"
    >
      <div className="mx-auto flex max-w-7xl gap-2 px-4 sm:px-6 lg:px-8">
        {TABS.map((tab) => {
          const selected = value === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              id={`tab-${tab.id}`}
              aria-controls={`panel-${tab.id}`}
              onClick={() => onChange(tab.id)}
              className={`-mb-px border-b-2 px-4 py-3 text-sm font-medium transition-colors sm:text-base ${
                selected
                  ? "border-white text-white"
                  : "border-transparent text-neutral-400 hover:border-neutral-600 hover:text-neutral-200"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}