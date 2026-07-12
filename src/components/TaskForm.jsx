import { useEffect, useState } from "react";
import { X } from "lucide-react";

const EMPTY_FORM = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
};

function todayISO() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

export default function TaskForm({ initialTask, onSubmit, onCancel }) {
  const isEdit = Boolean(initialTask);

  const [form, setForm] = useState(() =>
    initialTask
      ? {
          title: initialTask.title,
          description: initialTask.description || "",
          priority: initialTask.priority,
          dueDate: initialTask.dueDate || "",
        }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onCancel();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onCancel]);

  function updateField(field, val) {
    setForm((prev) => ({ ...prev, [field]: val }));
  }

  function validate() {
    const nextErrors = {};
    if (!form.title.trim()) {
      nextErrors.title = "Title is required.";
    }
    if (!form.dueDate) {
      nextErrors.dueDate = "Due date is required.";
    } else if (form.dueDate < todayISO()) {
      nextErrors.dueDate = "Due date can't be in the past.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      dueDate: form.dueDate,
    });
  }

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div
        className="modal task-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="taskFormTitle"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onCancel} aria-label="Close">
          <X size={16} />
        </button>
        <h3 id="taskFormTitle">{isEdit ? "Edit Task" : "Add Task"}</h3>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="e.g. Write project proposal"
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Optional details..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={form.priority}
                onChange={(e) => updateField("priority", e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="dueDate">Due Date</label>
              <input
                id="dueDate"
                type="date"
                value={form.dueDate}
                min={todayISO()}
                onChange={(e) => updateField("dueDate", e.target.value)}
              />
              {errors.dueDate && <span className="field-error">{errors.dueDate}</span>}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEdit ? "Save Changes" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
