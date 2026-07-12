import TaskCard from "./TaskCard";
import EmptyState from "./EmptyState";

export default function TaskList({
  tasks,
  hasAnyTasks,
  isFiltered,
  onEdit,
  onDelete,
  onToggleComplete,
  onLoadSamples,
}) {
  if (tasks.length === 0) {
    const variant = hasAnyTasks && isFiltered ? "search" : "empty";
    return (
      <EmptyState variant={variant} onLoadSamples={variant === "empty" ? onLoadSamples : null} />
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <TaskCard
          key={task.id}
          task={task}
          index={index}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </div>
  );
}
