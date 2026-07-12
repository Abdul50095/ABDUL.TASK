import { CheckCircle2, Clock, ListChecks } from "lucide-react";

export default function Dashboard({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  const stats = [
    { key: "total", label: "Total Tasks", value: total, tone: "signal", Icon: ListChecks },
    { key: "completed", label: "Completed", value: completed, tone: "mint", Icon: CheckCircle2 },
    { key: "pending", label: "Pending", value: pending, tone: "amber", Icon: Clock },
  ];

  return (
    <section className="dashboard" aria-label="Task summary">
      {stats.map((stat) => (
        <div className={`stat-card stat-${stat.tone}`} key={stat.key}>
          <span className="stat-icon" aria-hidden="true">
            <stat.Icon size={18} />
          </span>
          <span className="stat-value">{stat.value}</span>
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </section>
  );
}
