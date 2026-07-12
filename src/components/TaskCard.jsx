import { AlertCircle, Calendar, Check, Hash, Pencil, Trash2 } from "lucide-react";

const PRIORITY_LABEL = { low: "Low", medium: "Medium", high: "High" };

function formatDate(dateStr) {
  if (!dateStr) return "No due date";
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isOverdue(task) {
  if (task.completed || !task.dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(`${task.dueDate}T00:00:00`) < today;
}

export default function TaskCard({ task, index, onEdit, onDelete, onToggleComplete }) {
  const ticketId = `TSK-${String(index + 1).padStart(3, "0")}`;
  const overdue = isOverdue(task);

  return (
    <article
      className={`task-card priority-${task.priority} ${task.completed ? "is-complete" : ""}`}
      style={{ "--stagger": index % 6 }}
    >
      <div className="task-tab">
        <span>
          <Hash size={12} aria-hidden="true" /> {ticketId}
        </span>
        {overdue && (
          <span className="overdue-flag">
            <AlertCircle size={12} aria-hidden="true" /> overdue
          </span>
        )}
      </div>

      <div className="task-body">
        <div className="task-top">
          <button
            type="button"
            className="task-check"
            role="checkbox"
            aria-checked={task.completed}
            aria-label={task.completed ? "Mark task as pending" : "Mark task as complete"}
            onClick={() => onToggleComplete(task.id)}
          >
            {task.completed && <Check size={13} strokeWidth={3} />}
          </button>
          <h3 className="task-title">{task.title}</h3>
        </div>

        {task.description && <p className="task-desc">{task.description}</p>}

        <div className="task-meta">
          <span className={`priority-badge priority-badge-${task.priority}`}>
            <span className="priority-dot" aria-hidden="true"></span>
            {PRIORITY_LABEL[task.priority]}
          </span>
          <span className="task-date">
            <Calendar size={13} aria-hidden="true" /> {formatDate(task.dueDate)}
          </span>
        </div>

        <div className="task-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onEdit(task)}>
            <Pencil size={13} aria-hidden="true" /> Edit
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(task.id)}
          >
            <Trash2 size={13} aria-hidden="true" /> Delete
          </button>
        </div>
      </div>
    </article>
  );
}
