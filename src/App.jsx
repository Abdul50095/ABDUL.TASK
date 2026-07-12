import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { SAMPLE_TASKS } from "./data/sampleTasks";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import FilterTabs from "./components/FilterTabs";
import SearchBar from "./components/SearchBar";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import ConfirmModal from "./components/ConfirmModal";

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage("abdul-tasks", SAMPLE_TASKS);
  const [theme, setTheme] = useLocalStorage("abdul-tasks-theme", "light");

  const [filter, setFilter] = useState("all"); // all | pending | completed
  const [query, setQuery] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null); // null = add mode

  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }

  function openAddForm() {
    setEditingTask(null);
    setFormOpen(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingTask(null);
  }

  function handleSubmitTask(data) {
    if (editingTask) {
      setTasks((prev) => prev.map((t) => (t.id === editingTask.id ? { ...t, ...data } : t)));
    } else {
      setTasks((prev) => [
        ...prev,
        {
          id: makeId(),
          completed: false,
          createdAt: new Date().toISOString(),
          ...data,
        },
      ]);
    }
    closeForm();
  }

  function requestDelete(id) {
    setPendingDeleteId(id);
  }

  function confirmDelete() {
    setTasks((prev) => prev.filter((t) => t.id !== pendingDeleteId));
    setPendingDeleteId(null);
  }

  function cancelDelete() {
    setPendingDeleteId(null);
  }

  function toggleComplete(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function loadSampleData() {
    setTasks(SAMPLE_TASKS.map((t) => ({ ...t, id: makeId() })));
  }

  const trimmedQuery = query.trim().toLowerCase();

  const filteredTasks = tasks
    .filter((t) => {
      if (filter === "pending") return !t.completed;
      if (filter === "completed") return t.completed;
      return true;
    })
    .filter((t) => t.title.toLowerCase().includes(trimmedQuery))
    .sort((a, b) => (a.dueDate || "9999-99-99").localeCompare(b.dueDate || "9999-99-99"));

  const taskPendingDelete = tasks.find((t) => t.id === pendingDeleteId);
  const isFiltered = filter !== "all" || trimmedQuery.length > 0;

  const completedCount = tasks.filter((t) => t.completed).length;
  const filterCounts = {
    all: tasks.length,
    pending: tasks.length - completedCount,
    completed: completedCount,
  };

  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="app-shell">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="container">
        <section className="page-head">
          <span className="eyebrow">// {todayLabel}</span>
          <h1 className="page-title">Your Tasks</h1>
          <p className="page-sub">
            {tasks.length === 0
              ? "Nothing tracked yet — add your first task below."
              : `${filterCounts.pending} still open, ${filterCounts.completed} wrapped up.`}
          </p>
        </section>

        <Dashboard tasks={tasks} />

        <div className="toolbar">
          <SearchBar value={query} onChange={setQuery} />
          <FilterTabs active={filter} onChange={setFilter} counts={filterCounts} />
          <button type="button" className="btn btn-primary add-task-btn" onClick={openAddForm}>
            <Plus size={15} strokeWidth={2.5} /> Add Task
          </button>
        </div>

        <TaskList
          tasks={filteredTasks}
          hasAnyTasks={tasks.length > 0}
          isFiltered={isFiltered}
          onEdit={openEditForm}
          onDelete={requestDelete}
          onToggleComplete={toggleComplete}
          onLoadSamples={loadSampleData}
        />
      </main>

      {formOpen && (
        <TaskForm initialTask={editingTask} onSubmit={handleSubmitTask} onCancel={closeForm} />
      )}

      <ConfirmModal
        open={Boolean(pendingDeleteId)}
        title="Delete this task?"
        message={
          taskPendingDelete ? `"${taskPendingDelete.title}" will be permanently removed.` : ""
        }
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}
