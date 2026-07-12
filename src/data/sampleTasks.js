// Sample seed data. Used as the initial value for the "abdul-tasks"
// localStorage key, so the board isn't empty on first load or after a
// full reset — handy for screenshots and the demo recording. One task
// is deliberately overdue (dueDate in the past, not completed) to show
// off the "overdue" flag on TaskCard.

function daysFromToday(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export const SAMPLE_TASKS = [
  {
    id: "sample-1",
    title: "Wireframe the onboarding flow",
    description: "Rough out the 3-screen signup flow before the design review.",
    priority: "high",
    dueDate: daysFromToday(2),
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-2",
    title: "Fix mobile nav overlap on Safari",
    description: "The hamburger menu clips behind the hero on iOS.",
    priority: "high",
    dueDate: daysFromToday(-1),
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-3",
    title: "Write unit tests for useLocalStorage",
    description: "",
    priority: "medium",
    dueDate: daysFromToday(5),
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-4",
    title: "Reply to design review comments",
    description: "Address feedback from Friday's walkthrough.",
    priority: "medium",
    dueDate: daysFromToday(1),
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-5",
    title: "Update README with setup instructions",
    description: "",
    priority: "low",
    dueDate: daysFromToday(10),
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-6",
    title: "Research color contrast for dark mode",
    description: "Double-check WCAG AA compliance on the priority badge colors.",
    priority: "low",
    dueDate: daysFromToday(7),
    completed: false,
    createdAt: new Date().toISOString(),
  },
];
