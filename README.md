# 🌐 Web Projects Showcase — Interactive Multi-Project Hub

A unified, modern web portfolio and interactive application launcher created by **Sakthivel S** (`@sakthi1848`). This showcase hosts **10 complete, interactive web applications** built with **React**, **Vite**, **HTML5**, **CSS3**, and **JavaScript**.

Visitors land on an interactive Project Hub where they can search, filter by category, and launch each application inside an embedded responsive preview (Desktop, Tablet, and Mobile device frames) or open it full-screen in a new tab.

---

## 🚀 Live Demo & Repository

- **Live URL:** https://sakthi1848.github.io/WebInterface---Projects/
- **Repository:** https://github.com/sakthi1848/WebInterface---Projects
- **Author Profile:** https://github.com/sakthi1848

---

## 📂 Projects Included

| # | Project Name | Category | Tech Stack | Description |
|---|---|---|---|---|
| 1 | [Student Attendance Tracker](./projects/attendance-tracker/index.html) | React • Academic | React, Vite, CSS3 | Real-time classroom attendance tracker with 20-student roster, Present/Absent toggles, and live percentage stats. |
| 2 | [Interactive Calculator](./projects/calculator/index.html) | React • Utility | React, Vite, CSS Grid | Responsive digital calculator with keypad grid, operator evaluation, and clear controls. |
| 3 | [Registration Form & Validation](./projects/form-validation/index.html) | React • Security & Forms | React, Vite, Regex, CSS3 | Multi-field KYC registration form with Aadhaar, PAN, phone, password strength, address sync, and photo validation. |
| 4 | [Personal Interests & Hobbies](./projects/hobbies/index.html) | React • Showcase | React, Vite, CSS3 | Responsive visual card showcase highlighting Coding, Gaming, and Music interests. |
| 5 | [Developer Portfolio Website](./projects/personal-portfolio/index.html) | React • Portfolio | React, React Router, Vite | Multi-page developer portfolio for Sakthivel S covering Home, About, Skills, Projects, and Contact. |
| 6 | [Student Profile Card](./projects/student-profile-card/index.html) | React • Academic | React, Vite, CSS3 | Component-based student card displaying register number, department, semester, CGPA, attendance, and subjects. |
| 7 | [Student Report Card App](./projects/student-report-card/index.html) | React • Academic | React, Vite, localStorage | Academic marks dashboard with summary KPI cards, Add Student form, search, grade filter, and persistence. |
| 8 | [To-Do List Application](./projects/todo-list/index.html) | React • Productivity | React, Context API, Vite | Streamlined task organizer with progress bar, completion toggle, remaining count, and delete. |
| 9 | [Number Counter App](./projects/counter-app/index.html) | Vanilla JS • Utility | HTML5, CSS3, JavaScript | Clean numeric counter with instant `+1` increment and `-1` decrement controls. |
| 10 | [Student Profile Generator](./projects/student-profile-generator/index.html) | Vanilla JS • Academic | HTML5, CSS3, JavaScript | Interactive form that generates a student profile badge with automatic grade calculation (`A+` to `F`). |

---

## 🛠️ Repository Architecture

```text
WebInterface---Projects/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Automated GitHub Pages CI/CD workflow
├── projects/                           # Production-ready built applications
│   ├── attendance-tracker/
│   ├── calculator/
│   ├── counter-app/
│   ├── form-validation/
│   ├── hobbies/
│   ├── personal-portfolio/
│   ├── student-profile-card/
│   ├── student-profile-generator/
│   ├── student-report-card/
│   └── todo-list/
├── attendence/my-react-app/            # Source code (React + Vite)
├── calculater/my-react-app/            # Source code (React + Vite)
├── form validation/my-react-app/       # Source code (React + Vite)
├── my-react-app/                       # Source code (React + Vite — Hobbies)
├── portfolio/my-react-app/             # Source code (React + Vite + Router)
├── profile card/my-react-app/          # Source code (React + Vite)
├── report card/my-react-app/           # Source code (React + Vite)
├── todu list/my-react-app/             # Source code (React + Vite)
├── project.1.html                      # Source code (Vanilla HTML5 + CSS3 + JS)
├── project 2.html                      # Source code (Vanilla HTML5 + CSS3 + JS)
├── index.html                          # Root Project Hub & Interactive Launcher
├── build-all.js                        # Automated build & packaging script
├── package.json                        # Root scripts & configuration
└── .gitignore                          # Excludes node_modules and temp files
```

---

## 💻 Local Development

### 1. Preview Directly
Run a local static server from the repository root:

```bash
npm run preview
# or: npx serve .
```

### 2. Rebuild All Applications
To rebuild all 8 Vite projects and regenerate the `/projects` directory:

```bash
npm run build
# or: node build-all.js
```

---

## ⚙️ How Deployment Works

- **Root Hub (`index.html`)**: Served as the primary landing page when visiting the deployed domain.
- **Subpath Projects (`/projects/<app>/`)**: Every Vite project is configured with `base: './'` so assets resolve properly inside iframes, subdirectories, and standalone tabs.
- **GitHub Actions Workflow (`.github/workflows/deploy.yml`)**: Automatically installs dependencies, builds all apps, and deploys to GitHub Pages on every push to `main`.
- **Direct Branch Serving**: The pre-built `/projects` folder is committed so GitHub Pages works immediately even with classic branch deployment (`main` / `root`).

---

## 👤 Author

**Sakthivel S**  
GitHub: [@sakthi1848](https://github.com/sakthi1848)  
Department: B.E. CSE — Cyber Security
