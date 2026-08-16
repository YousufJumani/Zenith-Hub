# Zenith Hub - Responsive Full-Stack Dashboard

Zenith Hub is a responsive, modern full-stack web application incorporating a gorgeous user interface, a live public data feed, task management (CRUD) workspaces, and user authentication (Signup/Login/Logout) backed by JWT security.

---

## 🛠 Tech Stack Choices

- **Frontend**: **React** with **Vite**
  - *Why?* Vite provides near-instantaneous hot module replacement (HMR), extremely fast production bundling, and clean project boilerplate.
- **Styling**: **Vanilla CSS**
  - *Why?* Tailored styling with zero external UI framework dependencies. Custom components feature glassmorphism, responsive navigation drawers, CSS skeletons, and smooth transition animations.
- **Backend**: **Express (Node.js)**
  - *Why?* A fast, unopinionated routing framework for JavaScript developers that scales gracefully.
- **Database**: **File-based JSON Store**
  - *Why?* Eliminates binary compilation and compilation dependencies (like node-gyp or SQLite binaries on Windows), making the codebase portable. It automatically initializes on the first query.

---

## 📂 Project Structure

```
/
├── backend/
│   ├── db.js          # File database helper using Node fs.promises
│   ├── server.js      # Express server, authentication middleware & API endpoints
│   ├── package.json   # Backend dependencies (express, jwt, bcrypt, cors)
│   └── .env           # Environment variables (port, JWT secrets)
│
├── frontend/
│   ├── index.html     # HTML page shell
│   ├── src/
│   │   ├── main.jsx   # React entrypoint
│   │   ├── App.jsx    # Hash router & root state orchestrator
│   │   ├── App.css    # Typography, glassmorphic styles, responsive grids
│   │   └── components/
│   │       ├── Navbar.jsx            # Mobile-responsive navigation header
│   │       ├── Hero.jsx              # Landing page hero banner
│   │       ├── Features.jsx          # Reusable features cards
│   │       ├── PublicApiTracker.jsx  # Live API fetch, search, filter, offline simulator
│   │       ├── AuthForm.jsx          # Validation-heavy login/signup panel
│   │       └── CrudDashboard.jsx     # Protected tasks list, CRUD controls, loading states
│   └── package.json   # Frontend packages and build scripts
│
└── README.md          # Setup instructions & project documentation
```

---

## 🚀 Installation & Local Running

Ensure you have **Node.js (v24+)** and **npm** installed.

### 1. Start the Backend API
```bash
cd backend
npm install
npm start
```
*The server will run on `http://localhost:5000`.*

### 2. Start the Frontend React Client
Open a new terminal shell:
```bash
cd frontend
npm install
npm run dev
```
*The client will launch on `http://localhost:5173` (or the next available port).*

---

## ⚡ Key Features

1. **Responsive UI**: Fully fluid grids scale automatically across mobile, tablet, and desktop breakpoints. Mobile features a responsive hamburger drawer.
2. **Public API Feed**: Consumes live JSON records with:
   - Interactive search.
   - User group filters.
   - An **"Offline Simulator" button** to test connection interruption error states.
   - Pulsing skeleton loading blocks.
3. **Protected CRUD Dashboard**:
   - Create project tasks with custom descriptions.
   - View, edit title/descriptions, toggle completion status, or delete items.
   - Action feedback indicators prevent "instant/fake" transitions.
4. **JWT Authentication**:
   - Securely hashes passwords on registration using `bcryptjs`.
   - Issues tokens via `jsonwebtoken`.
   - Automatically signs out expired sessions.
   - Redirects unauthorized routes back to login.
