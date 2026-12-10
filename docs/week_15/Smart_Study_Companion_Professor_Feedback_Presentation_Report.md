# Smart Study Companion — Presentation Restructuring Report (Based on Final Script & Professor Feedback)

- **Project:** Smart Study Companion (`StudySmart`) — *Transforming Academic Planning into Intelligent Learning*
- **Team:** Team 5 — Ulsan College (Capstone Design Fall 2026)
- **Format:** Technical Presentation and Live Product Demonstration (~7–8 minutes, followed by Q&A)
- **Date:** December 10, 2026
- **Live Application:** https://team-5-capstone-design-761v.vercel.app/
- **GitHub Repository:** https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design

---

## 1. Purpose of This Report

Based on our finalized presentation script (`docs/week_14/Script_presentation.md`) and our professor's feedback, slides that currently contain **multiple bullet points, table rows, or demonstration steps** are expanded so that **each single point gets its own dedicated slide**, paired with a **matching genuine screenshot or diagram**, while keeping our script wording, presenter order, and responsibilities intact.

---

## 2. Presentation Responsibilities & Slide Order

| Order | Member | Project Role | Presentation Responsibility | Original Script Slide | Expanded Slides | Count |
|---:|---|---|---|---|---|---:|
| 1 | **Prince Karki** | Software Tester | Project introduction and objectives | Slides 1–2 | Slides 1–6 | 6 |
| 2 | **J.N. Oli** | UI/UX Designer & Frontend Developer | Design presentation & live demo coordination *(Computer Controller)* | Slide 3 | Slides 7–11 | 5 |
| 3 | **Sumit Adhikari** | Database Developer & Manager | Database architecture, integration and security | Slide 4 | Slides 12–19 | 8 |
| 4 | **Nabin Khadka** | Full-Stack Developer | Technical implementation & live product demonstration | Slide 5 + Demos 1–8 | Slides 20–28 | 9 |
| 5 | **Prabin** | Software Tester | Software testing and quality assurance | Slide 6 | Slides 29–34 | 6 |
| 6 | **Prince Karki** | Software Tester | Project outcomes, future direction and conclusion | Slide 7 | Slides 35–36 | 2 |
| **Total** | **5 Members** | **All Sections** | **Full Presentation** | **7 Script Slides** | **Slides 1–36** | **36 Slides** |

---

## 3. Slide-by-Slide Restructuring Plan (One Point + Matching Image per Slide)

### Section 1: Project Introduction & Objectives — **Prince Karki** (`Software Tester`)

| Slide | Point / Content on Screen | Matching Genuine Image / Visual | Script Notes & Coordination |
|---:|---|---|---|
| **1** | **Project Introduction:** *Smart Study Companion: Organize, Learn and Achieve.* | `ssc_logo.png` + `docs/user_guide/screenshots/03-dashboard.png` + Team 5 roles table | Introduce Team 5, Smart Study Companion, and the problem of scattered student platforms. |
| **2** | *Centralized academic management* | Diagram: Scattered Tools → **Smart Study Companion** | Explain combining academic organization and learning support in one place. |
| **3** | *Personalized study planning* | `docs/user_guide/screenshots/07-time-schedule.png` | Show how students organize academic profiles and study schedules. |
| **4** | *Interactive quiz practice* | `docs/user_guide/screenshots/06-quiz-practice.png` | Show interactive quiz practice for exam preparation. |
| **5** | *AI-assisted learning* | `docs/user_guide/screenshots/08-ai-tutor.png` | Explain AI-assisted learning support when studying independently. |
| **6** | *Academic progress monitoring* | `docs/user_guide/screenshots/05-study-analytics.png` | Show progress monitoring; transition to **J.N. Oli**. |

---

### Section 2: UI/UX Design and Frontend Development — **J.N. Oli** (`UI/UX Designer and Frontend Developer`)

| Slide | Point / Content on Screen | Matching Genuine Image / Visual | Script Notes & Coordination |
|---:|---|---|---|
| **7** | *Responsive interface* | `docs/user_guide/screenshots/03-dashboard.png` (`1440×900`) + `docs/time_schedule/Evidence/after-schedule-mobile.png` (`390 px`) | Explain responsive layouts across desktop and mobile devices. |
| **8** | *Consistent navigation* | `docs/time_schedule/Evidence/after-sidebar-nav.png` + `docs/user_guide/screenshots/03-dashboard.png` | Show consistent sidebar navigation across subjects, dashboard, tasks, quizzes, and tools. |
| **9** | *Light and dark themes* | `docs/user_guide/screenshots/03-dashboard.png` (Light) vs. `docs/user_guide/screenshots/09-settings-dark-mode.png` (Dark) | Show Light and Dark Mode visual hierarchy and compatibility. |
| **10** | *Organized academic workflows* | `docs/user_guide/screenshots/02-subjects-university.png` → `04-study-tasks.png` → `05-study-analytics.png` | Explain designing around students' daily academic activities. |
| **11** | *User-friendly interactions* | `docs/user_guide/screenshots/08-ai-tutor.png` + `docs/time_schedule/Evidence/after-task-card-description.png` | Explain usability improvements from testing and feedback; transition to **Sumit** *(Oli remains at computer)*. |

---

### Section 3: Database and System Architecture — **Sumit Adhikari** (`Database Developer and Manager`)

| Slide | Point / Content on Screen | Matching Genuine Image / Visual | Script Notes & Coordination |
|---:|---|---|---|
| **12** | *Architecture: User → Frontend → Supabase Services → PostgreSQL* | End-to-End Architecture Flow Diagram | Explain cloud-based architecture connecting users, frontend, Supabase, and PostgreSQL. |
| **13** | *Frontend — HTML, CSS, JavaScript and Vite* | Frontend Stack & Module Visual | Explain client-side UI and Vite multi-page bundling. |
| **14** | *Backend Services — Supabase* | Supabase Auth, Storage & Edge Functions Diagram | Explain how Supabase connects frontend actions to backend services. |
| **15** | *Database — PostgreSQL* | Relational Schema Groups Diagram (*Profiles, Universities, Subjects, Tasks, Quizzes, Schedules, AI Tutor*) | Explain academic data storage, task descriptions, AI Tutor conversations, and scheduling. |
| **16** | *Authentication — Supabase Auth* | `docs/user_guide/screenshots/01-login.png` + Session Flow | Explain authenticated student identities and session management. |
| **17** | *Security — Row Level Security* | Two-Student RLS Diagram (`auth.uid() = student_id`) | Explain RLS access restrictions and note that complete live security verification remains an outstanding release requirement. |
| **18** | *Deployment — Vercel* | `docs/week_13/Evidence/vercel_deployment/vercel-deployments-production-223ab15.png` | Show live web hosting on Vercel. |
| **19** | *Version Control — Git and GitHub* | Team 5 Repository & Branch/PR Flow Visual | Explain collaborative version control and migration management; transition to **Nabin**. |

---

### Section 4: Full-Stack Development & Live Product Demonstration — **Nabin Khadka** (`Full-Stack Developer & Live Demonstrator`, Computer Controller: **J.N. Oli**)

| Slide | Point / Content on Screen | Matching Genuine Image / Visual | Oli's Action & Nabin's Narration |
|---:|---|---|---|
| **20** | *Full-Stack Integration Overview* | Full-Stack Layer Diagram (`Frontend ↔ Services ↔ Supabase / Fallback`) | Nabin introduces full-stack integration before walking through the workflow. |
| **21** | *Demonstration 1 · Authentication* | `docs/user_guide/screenshots/01-login.png` | **Oli:** Open application and access prepared demo account. **Nabin:** Explain personalized workspace access. |
| **22** | *Demonstration 2 · Subjects and University* | `docs/user_guide/screenshots/02-subjects-university.png` | **Oli:** Open Subjects & University. **Nabin:** Explain university, major, and subject selection. |
| **23** | *Demonstration 3 · Dashboard* | `docs/user_guide/screenshots/03-dashboard.png` | **Oli:** Open Dashboard. **Nabin:** Explain study overview, upcoming deadlines, and progress indicators. |
| **24** | *Demonstration 4 · Study Task Management* | `docs/user_guide/screenshots/04-study-tasks.png` + `docs/time_schedule/Evidence/after-task-description-form.png` | **Oli:** Create a sample study task. **Nabin:** Explain task CRUD and database persistence. |
| **25** | *Demonstration 5 · Quiz Practice* | `docs/user_guide/screenshots/06-quiz-practice.png` | **Oli:** Open Quiz Practice and demonstrate a sample question. **Nabin:** Explain practice, results, and AI quiz support (subject to service availability). |
| **26** | *Demonstration 6 · AI Tutor* | `docs/user_guide/screenshots/08-ai-tutor.png` | **Oli:** Open AI Tutor with a prepared question *(if approved)*. **Nabin:** Explain AI-assisted academic explanations. |
| **27** | *Demonstration 7 · Time Schedule* | `docs/user_guide/screenshots/07-time-schedule.png` | **Oli:** Open Time Schedule *(if approved within final scope)*. **Nabin:** Explain study session planning. |
| **28** | *Demonstration 8 · Analytics & Live App Link* | `docs/user_guide/screenshots/05-study-analytics.png` + **`OPEN LIVE APPLICATION ↗`** + QR Code + `https://team-5-capstone-design-761v.vercel.app/` | **Oli:** Open Analytics, then return to slides. **Nabin:** Summarize unified integration and introduce **Prabin**. |

---

### Section 5: Software Testing and Quality Assurance — **Prabin** (`Software Tester`)

| Slide | Point / Content on Screen | Matching Genuine Image / Visual | Script Notes & Evidence Scope |
|---:|---|---|---|
| **29** | *Authentication — Login and session behavior* | `docs/user_guide/screenshots/01-login.png` | Explain authentication and session verification. |
| **30** | *Functional Testing — Subjects, tasks and quizzes* | `docs/week_13/Evidence/three_bug_fixes/bug96-dashboard-search-after.png` + `bug101-upcoming-deadlines-after.png` | Explain functional workflow testing across core student tasks. |
| **31** | *UI/UX Testing — Navigation and responsiveness* | `docs/user_guide/screenshots/09-settings-dark-mode.png` + `docs/time_schedule/Evidence/after-schedule-mobile.png` | Explain responsive layout and navigation testing. |
| **32** | *Regression Testing — Previously reported defects* | `docs/time_schedule/Evidence/after-subject-remove-confirmation.png` + `after-schedule-conflict.png` + Automated Suites (`Vitest 117/117`, `Mocked Playwright 14/14` W13 & `6/6` Dec 9) | Explain defect tracking in GitHub issues and regression retests. |
| **33** | *Database Verification — Data persistence and access controls* | Local PGlite (`7/7 PASS`) + Targeted SQL checks (`13` executed) + Scope Note | Distinguish local/simulated database checks from outstanding two-account live security verification. |
| **34** | *Release Verification — Deployment and handoff readiness* | Team 4 Independent Review (`18/18 PASS`) + Release Scope Note | Distinguish verified functionality from pending live E2E and release checks; transition to **Prince Karki**. |

---

### Section 6: Project Outcomes, Future Direction and Conclusion — **Prince Karki** (`Software Tester`)

| Slide | Point / Content on Screen | Matching Genuine Image / Visual | Script Notes & Coordination |
|---:|---|---|---|
| **35** | *Project Outcomes & Future Direction — Academic organization meets intelligent learning* | `docs/user_guide/screenshots/03-dashboard.png` + `06-quiz-practice.png` | Summarize integrated value, team engineering experience, outstanding verification priority, and future personalization/accessibility improvements. |
| **36** | *Conclusion, Thank You & Q&A — Organize Smarter. Learn Better. Achieve More.* | `ssc_logo.png` + Closing Card + Q&A Responsibility Table (`Prince`, `Nabin`, `J.N. Oli`, `Sumit`, `Prabin`) | Thank professor and audience; invite questions across each member's area. |

---

## 4. Q&A Responsibility & Demonstration Guidelines (Preserved from Script)

| Question Category | Responsible Member |
|---|---|
| Project objectives and educational value | **Prince Karki** |
| Full-stack development and system integration | **Nabin Khadka** |
| UI/UX design and frontend development | **J.N. Oli** |
| Database architecture and security | **Sumit Adhikari** |
| Software testing and quality assurance | **Prince Karki / Prabin** |

- Demonstrate only actual implemented functionality, keep features outside the approved final scope out of the live demo, and clearly distinguish live results from backup evidence.
