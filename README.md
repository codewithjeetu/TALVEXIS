# TALVEXIS

**TALVEXIS – Intelligent Academia–Industry Collaboration Platform**  
*Turning Potential into Opportunity.*

- **Problem Statement ID**: `SIH26044`
- **Problem Statement**: Portal for Academia - Industry collaboration for Skill Mapping, Internships and Placement.
- **Team Name**: **THE VISIONARIES**
- **Team Members**: Jeetu Choudhary, Aditya Choudhary, Divyansh

## Tech Stack
- **React.js** (React 18 + React Router DOM)
- **Tailwind CSS** (Deep Navy Blue, Electric Teal, White & Subtle Light Grey SaaS Theme)
- **Lucide React** (UI Icons) + Custom TALVEXIS Connected-Network SVG Brand Mark
- **Vite** (Development & Build Tooling)

## Project Structure
```text
src/
├── components/
│   ├── common/            # Navbar, Footer, Logo, LoadingScreen, DashboardLayout, StatCard, Badge, Modal, ProgressBar
│   └── student/           # 9 modular Student Dashboard modules
├── context/               # AuthContext & DataContext (centralized state ready for Phase 2 REST/GraphQL API)
├── data/                  # Realistic sample/demo data (mockData.js)
├── pages/
│   ├── HomePage.jsx       # Landing page with Hero, 4 Role Cards, Features, Workflow, Sample Stats, Contact
│   ├── AboutPage.jsx      # Dedicated About page with SIH26044, THE VISIONARIES team & mission
│   ├── auth/              # LoginPage.jsx & RegisterPage.jsx with role selection & validation
│   └── dashboards/        # Student, Industry, Academician, Institution, and Admin dashboards
├── utils/                 # Deterministic skill matching & career analytics helpers
├── App.jsx                # Route definitions, dynamic titles, lazy loading & role-protected routing
└── main.jsx               # Entry point
```

## Running Locally
```bash
npm install
npm run dev
```

## Demo Accounts (Password: `password123`)
- **Student**: `aarav.student@demo.edu`
- **Industry**: `priya.hr@nexacloud.demo`
- **Academician**: `meera.iyer@nit.demo.edu`
- **Institution**: `placement@nit.demo.edu`
- **Admin**: `admin@talvexis.demo`
