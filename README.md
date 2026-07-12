# 📝 Task Manager

A modern and responsive Task Manager web application built with **React** and **Vite**. This application helps users organize their daily tasks by allowing them to create, edit, delete, search, and filter tasks while automatically saving data in the browser using Local Storage.

---

## 🚀 Features

- ✅ Add new tasks
- ✏️ Edit existing tasks
- 🗑️ Delete tasks with confirmation dialog
- ✔️ Mark tasks as completed or pending
- 🔍 Search tasks by title
- 📂 Filter tasks:
  - All Tasks
  - Pending
  - Completed
- 🌙 Dark Mode / ☀️ Light Mode
- 💾 Automatic Local Storage persistence
- 📊 Dashboard displaying task statistics
- 📅 Due date support
- 📱 Responsive design

---

## 🛠️ Built With

- React 18
- Vite
- JavaScript (ES6+)
- CSS3
- Lucide React Icons

---

## 📁 Project Structure

```
task-manager/
│
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── Navbar.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskForm.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterTabs.jsx
│   │   ├── ConfirmModal.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── hooks/
│   │   └── useLocalStorage.js
│   │
│   ├── data/
│   │   └── sampleTasks.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/Abdul50095/ABDUL.TASK.git
```

Navigate into the project directory:

```bash
cd task-manager
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 💡 How It Works

- Tasks are stored using the browser's **Local Storage**, so your data remains available even after refreshing the page.
- Users can quickly search for tasks by title.
- Tasks can be filtered based on their completion status.
- Completed tasks can be toggled back to pending.
- Due dates are used to sort tasks automatically.
- Theme preference is also saved in Local Storage.

---

## 🎯 Future Improvements

- User authentication
- Cloud database integration
- Categories and tags
- Task priority levels
- Drag-and-drop task organization
- Notifications and reminders
- Calendar view
- Mobile application version

---

## 👨‍💻 Author

**Abdul Rehman**

GitHub: https://github.com/abdul50095



---

## 📄 License

This project is licensed under the MIT License.

Feel free to use, modify, and distribute this project.

---

⭐ If you found this project helpful, consider giving it a star!