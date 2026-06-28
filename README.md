# UserSphere — Corporate Directory Manager

A professional-grade **User Management Dashboard** built with React and Vite, integrating the [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) REST API. Designed for a company recruitment assessment with an emphasis on clean UX, full CRUD functionality, and modern design.

---

## 🚀 Live Features

| Feature | Details |
|---|---|
| **View Users** | Fetches all users from JSONPlaceholder `/users` on load |
| **Add User** | POST to API → updates local state with unique ID; confetti 🎉 on success |
| **Edit User** | Loads current data into modal; PUT to API → updates local state |
| **Delete User** | Custom confirm dialog → DELETE to API → removes from local state |
| **Search** | Real-time cross-field search (name, email, department) |
| **Filter Popup** | Multi-field popover: First Name, Last Name, Email, Department |
| **Sort** | Click any column header (ID, First Name, Last Name, Email, Department) — ASC/DESC toggle |
| **Pagination** | Page size selector: 10, 25, 50, 100 rows; page number navigation |
| **Card View** | Toggle between table and card grid layouts |
| **Dark / Light Mode** | Persisted to `localStorage`; respects `prefers-color-scheme` |
| **Loading Skeletons** | Shimmer placeholders while API data loads |
| **Toast Notifications** | Auto-dismissing success/error/info alerts with progress bars |
| **Form Validation** | Required fields, email regex, min-length checks with inline errors |
| **Responsive Design** | Mobile-first layout, works on all screen sizes |

---

## 🛠️ Tech Stack

- **Framework**: React 18 (JavaScript / JSX) + Vite 6
- **Styling**: Vanilla CSS with CSS Custom Properties (no Tailwind, no CSS-in-JS)
- **Icons**: Lucide React
- **Animation**: `canvas-confetti` for celebratory user creation
- **HTTP**: Native `fetch` API (no Axios dependency)
- **Backend**: [JSONPlaceholder](https://jsonplaceholder.typicode.com/) mock REST API

---

## 📦 Setup & Run Instructions

### Prerequisites
- Node.js **v18+** and npm **v9+**

### Install & Start

```bash
# Clone or extract the project
cd assignment

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be live at **http://localhost:5173/**

### Build for Production

```bash
npm run build
# Output is in the /dist folder
```

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Brand logo, stats cards, theme toggle
│   ├── Toolbar.jsx         # Search bar, filter popup, sort select, view toggle, Add button
│   ├── UserTable.jsx       # Desktop sortable table view
│   ├── UserCard.jsx        # Mobile responsive card grid view
│   ├── UserModal.jsx       # Add / Edit user form with validation
│   ├── ConfirmDialog.jsx   # Custom delete confirmation dialog
│   ├── Pagination.jsx      # Page size & page number controls
│   ├── Toast.jsx           # Toast notification system
│   └── Skeleton.jsx        # Shimmer loading placeholders
├── services/
│   └── api.js              # JSONPlaceholder CRUD wrappers (GET, POST, PUT, DELETE)
├── styles/
│   ├── variables.css       # CSS design tokens (light & dark themes)
│   ├── global.css          # Resets, fonts, scrollbar, utilities
│   ├── dashboard.css       # Page layout
│   ├── header.css          # Header & stats card styles
│   ├── toolbar.css         # Search, filter popup, sort styles
│   ├── table.css           # Table and card grid styles
│   ├── modal.css           # Modal overlay and form styles
│   ├── confirm.css         # Confirm dialog styles
│   ├── pagination.css      # Pagination bar styles
│   ├── skeleton.css        # Shimmer animation styles
│   └── toast.css           # Toast notification styles
├── App.jsx                 # Root component – state, filters, CRUD handlers
└── main.jsx                # Entry point with ErrorBoundary
```

---

## ⚙️ Key Assumptions & Design Decisions

1. **JSONPlaceholder is read-only**: All POST/PUT/DELETE requests are correctly sent to the API, but the mock server doesn't persist state. The app simulates persistence by maintaining **local React state** after each successful API response — this is the standard practice for JSONPlaceholder-based assessments.

2. **Department field**: JSONPlaceholder's `/users` endpoint does not include a `department` field. We derive a department by mapping `user.id % 10` to a curated list of 10 realistic departments. This ensures each user gets a consistent, stable department across the session.

3. **User name splitting**: JSONPlaceholder returns a `name` field (full name string). We split it into `firstName` and `lastName` on the client side to meet the dashboard's column requirements.

4. **IDs for locally added users**: JSONPlaceholder always returns `id: 11` for POST responses. We compute `Math.max(existingMaxId + 1, apiId)` to guarantee uniqueness when multiple users are added within a session.

5. **Custom confirm dialog**: Replaced the browser's native `window.confirm` with a branded, animated in-app modal for a consistent premium experience.

6. **No external state libraries**: All state is managed with React's built-in `useState` and `useMemo` — intentionally keeping dependencies minimal and the code easy to audit.

---

## 🧩 Challenges & Improvements

### Challenges Faced

- **JSONPlaceholder data shape mismatch**: The API returns `name` (full string) but the UI needs `firstName` / `lastName`. Writing a robust parser that handles multi-word last names (e.g., "Leanne Graham" → first: "Leanne", last: "Graham") required care.
- **ID collision for new users**: JSONPlaceholder always returns `id: 11` for new POSTs. Required a `Math.max` guard to prevent duplicate keys in React when users add multiple records.
- **Filter + Sort + Pagination chaining**: Ensuring the filter → search → sort → paginate pipeline was both correct and performant required a carefully ordered `useMemo` chain.

### Improvements with More Time

- **Backend / BFF layer**: Replace JSONPlaceholder with a real REST API or Firebase Firestore for true data persistence.
- **Row-level optimistic updates**: Immediately reflect changes in the UI before API confirmation, with rollback on failure.
- **Bulk actions**: Select multiple users for batch delete or export.
- **Drag-and-drop column reordering**: Allow users to customize which columns appear and their order.
- **Export to CSV/Excel**: One-click download of filtered user data.
- **Unit & integration tests**: Add Vitest + React Testing Library test suites for all components and the API service layer.
- **Virtualized list**: For very large datasets (thousands of users), replace the DOM table with a windowed list (e.g., `react-window`) for performance.

---

## 🎨 Design Notes

- **Design System**: CSS Custom Properties for dual-theme (light/dark) with one `data-theme` attribute swap.
- **Typography**: Google Fonts — `Outfit` for headings, `Inter` for body text.
- **Colors**: Indigo (`#6366f1`) primary, Emerald green for success, Rose red for errors — harmonious HSL palette.
- **Glassmorphism**: Applied to cards, toolbar, toasts, and modals using `backdrop-filter: blur`.
- **Micro-animations**: Hover lifts on cards, shimmer skeletons, toast slide-ins, modal slide-up, confetti burst on user creation.
