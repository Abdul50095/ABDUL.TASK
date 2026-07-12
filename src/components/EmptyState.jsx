import { ClipboardList, SearchX } from "lucide-react";

export default function EmptyState({ variant = "empty", onLoadSamples }) {
  const isSearch = variant === "search";
  const content = isSearch
    ? {
        Icon: SearchX,
        title: "No matches found",
        message: "Nothing matches your search or filter. Try a different keyword or switch tabs.",
      }
    : {
        Icon: ClipboardList,
        title: "Nothing on the board yet",
        message: "Add your first task and it'll show up here.",
      };

  return (
    <div className="empty-state">
      <span className="empty-icon" aria-hidden="true">
        <content.Icon size={30} strokeWidth={1.5} />
      </span>
      <h3>{content.title}</h3>
      <p>{content.message}</p>
      {onLoadSamples && (
        <button type="button" className="btn btn-outline btn-sm empty-state-btn" onClick={onLoadSamples}>
          Load sample tasks
        </button>
      )}
    </div>
  );
}
