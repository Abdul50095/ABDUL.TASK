const FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "completed", label: "Completed" },
];

export default function FilterTabs({ active, onChange, counts }) {
  return (
    <div className="filter-tabs" role="tablist" aria-label="Filter tasks by status">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          type="button"
          role="tab"
          aria-selected={active === f.key}
          className={`filter-tab ${active === f.key ? "active" : ""}`}
          onClick={() => onChange(f.key)}
        >
          {f.label}
          <span className="filter-count">{counts?.[f.key] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
