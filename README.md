# TaskMan - Fast and Efficient Task Manager

Welcome to **TaskMan**, a modern, user-friendly task management app built with React. Designed for simplicity and performance, TaskMan helps you organize your tasks efficiently with reminders, filtering, and a clean interface.

## Features

- Add, edit, and delete tasks with title, description, and due date.
- Filter tasks by completion status: All, Completed, Incomplete.
- Prevent selecting past dates when creating tasks.
- Reminder notifications at 24h, 12h, 6h, 3h, and 1h before due date.
- Both in-app toast and device (system) notifications.
- Responsive design with smooth user experience.
- Separate pages for About, Contact, Privacy Policy, and Terms of Service.
- Persistent tasks stored in browser localStorage.

---

## Tech Stack

- **React** – Frontend UI library.
- **React Router DOM** – Client-side routing.
- **React Toastify** – Toast notifications.
- **UUID** – Unique ID generation for tasks.
- **Tailwind CSS** – Utility-first CSS framework for styling.
- **Browser Notifications API** – For system notifications.

---

## Project Structure
```
src/
├── components/
│ ├── About.jsx
│ ├── Contact.jsx
│ ├── Footer.jsx
│ ├── Manager.jsx
│ ├── Navbar.jsx
│ ├── PrivacyPolicy.jsx
│ ├── TermsOfService.jsx
├── App.jsx
├── index.js
├── styles.css (Tailwind imports or custom styles)
```

- **App.jsx**: Main app component handling routing and layout.
- **Manager.jsx**: Core task management component with task CRUD and reminders.
- **Contact.jsx**, **About.jsx**, **PrivacyPolicy.jsx**, **TermsOfService.jsx**: Informational pages.
- **Navbar.jsx** and **Footer.jsx**: Navigation and footer UI components.

---

## Setup & Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- npm (comes with Node.js)

### Steps

1. **Clone the repository**
```
git clone https://github.com/your-username/taskman.git
cd taskman
```

2. **Install dependencies**

Using npm:
```
npm install

npm run dev


3. Open your browser and navigate to:
```
http://localhost:5137
```

You should see the TaskMan app running!

---


## Usage

- **Add a Task:** Fill in the title, description, and due date (cannot be in the past), then click "Save".
- **Edit a Task:** Click the edit icon on an incomplete task to load it into the form for updating.
- **Mark Complete:** Click the checkmark icon to mark a task as completed.
- **Delete a Task:** Click the trash icon to remove a task.
- **Filter Tasks:** Use the checkboxes to filter between all, completed, or incomplete tasks.
- **Navigate:** Use the navbar to visit About, Contact, Privacy Policy, and Terms of Service pages.

---

Thank you for using **TaskMan** — your fast and efficient task manager! 🚀
