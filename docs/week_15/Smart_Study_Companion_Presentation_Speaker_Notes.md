# Smart Study Companion — Final Presentation Speaker Notes

- **Project:** Smart Study Companion (`StudySmart`)
- **Team:** Team 5 — Ulsan College (Capstone Design Fall 2026)
- **Live URL:** https://team-5-capstone-design-761v.vercel.app/
- **Repository:** https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design
- **Target Duration:** ~7 minutes 40 seconds (+ Q&A)

---

## Presentation Order & Timing

| Order | Presenter | Role | Slides | Est. Duration |
|---:|---|---|---|---|
| 1 | **Prince Karki** | Software Tester | Slides 1–2 | 45 sec |
| 2 | **J.N. Taj Oli** | UI/UX Designer & Frontend Developer *(+ Computer Controller)* | Slide 3 | 45 sec |
| 3 | **Sumit Adhikari** | Database Developer & Manager | Slide 4 | 50 sec |
| 4 | **Nabin Khadka** | Full-Stack Developer *(+ Live Product Demonstrator)* | Slides 5–7 | 3 min 20 sec |
| 5 | **Prabin Rai** | Software Tester | Slide 8 | 50 sec |
| 6 | **Prince Karki** | Software Tester | Slide 9 | 40 sec |
| — | *Transitions* | Smooth handoffs & screen switching | — | 30 sec |

---

## Slide 1 — Cover Page
**Presenter:** Prince Karki (`Software Tester`) | **Duration:** ~20 sec  
**Computer Controller:** J.N. Taj Oli displays Slide 1 in fullscreen.

> "Good afternoon, respected professor and fellow students. We are Team 5 from Ulsan College, and today we are presenting our Fall 2026 Capstone project: **Smart Study Companion**.
>
> Our team brings together five roles: **J.N. Taj Oli** for UI/UX and Frontend (who is also operating the computer today), **Sumit Adhikari** for Database Development and Security, **Nabin Khadka** for Full-Stack Development and our live product demonstration, **Prabin Rai** for Software Testing and QA, and myself, **Prince Karki**, for Software Testing."

**Transition:** J.N. Taj Oli advances to Slide 2.

---

## Slide 2 — Problem Statement and Project Objectives
**Presenter:** Prince Karki (`Software Tester`) | **Duration:** ~25 sec

> "University students manage multiple subjects, assignments, exam schedules, and learning resources, but these tools are usually scattered across separate platforms. This creates unnecessary complexity and missed deadlines.
>
> Our primary objective was to combine academic organization with interactive learning support inside one simple web platform. Students can configure their university profile, manage study tasks, practice quizzes, use AI-assisted explanations, and monitor progress in one place.
>
> To explain how these objectives are reflected in our interface, I would like to invite **J.N. Taj Oli**."

**Transition:** J.N. Taj Oli advances to Slide 3.

---

## Slide 3 — UI/UX Design and Frontend Development
**Presenter:** J.N. Taj Oli (`UI/UX Designer and Frontend Developer`) | **Duration:** ~45 sec

> "As the UI/UX designer and frontend developer, my goal was to turn our features into a clear and accessible student experience.
>
> We organized the interface around a consistent 7-item sidebar navigation, responsive layouts for both desktop (`1440 × 900 px`) and mobile (`390 × 844 px`), and full Light Mode and Dark Mode support.
>
> During personal Chrome DevTools verification under **Issue #115**, I tested all views across desktop and mobile, reported schedule subject validation (**Issue #116**, retested PASS), and fixed the AI Tutor mobile placeholder clipping bug in `public/index.html` (**Issue #117**, merged via **PR #119** after 9/9 visual checks and peer review).
>
> Behind this interface is our cloud database and backend architecture. **Sumit** will now explain that layer."

**Transition:** J.N. Taj Oli advances to Slide 4 and remains at the computer to control slides and demo navigation.

---

## Slide 4 — Database and System Architecture
**Presenter:** Sumit Adhikari (`Database Developer and Manager`) | **Duration:** ~50 sec

> "Smart Study Companion uses a cloud-based architecture built on **Supabase** and **PostgreSQL**.
>
> Our database schema is organized into **15 versioned SQL migrations (`001–015`)** on `main`, storing user profiles, the university and subject catalog, study tasks with optional descriptions, quiz attempts, study schedules, and AI Tutor tables.
>
> For data privacy, we implemented **Row Level Security (RLS)** policies on student-owned tables so users can only access rows matching their authenticated ID (`auth.uid() = student_id`).
>
> In our December 2 database review, we verified core RLS policies and ran 13 targeted simulated checks, while honestly recording that migrations `009`, `010`, and `012` are missing in live Supabase and direct authenticated client-JWT `DATA-01` verification remains pending.
>
> **Nabin** will now explain full-stack development and demonstrate how everything works together."

**Transition:** J.N. Taj Oli advances to Slide 5.

---

## Slide 5 — Full-Stack Development
**Presenter:** Nabin Khadka (`Full-Stack Developer`) | **Duration:** ~50 sec

> "As the full-stack developer, my focus was connecting the frontend interface with our backend services and deployment pipeline.
>
> On the core MVP side, I integrated Supabase authentication with Brevo SMTP password recovery, cascading university and subject selection, study task management, quiz practice, and study analytics — plus a **Local Preview** fallback for offline reliability.
>
> We also delivered post-MVP enhancements including optional task descriptions and the manual Time Schedule planner, while pausing new feature expansion to focus on bug fixes like **PR #121** (`#96`, `#97`, `#101`) and quality verification.
>
> Next, let's look at the six core features from a student's perspective."

**Transition:** J.N. Taj Oli advances to Slide 6.

---

## Slide 6 — Core Application Features
**Presenter:** Nabin Khadka (`Full-Stack Developer`) | **Duration:** ~35 sec

> "Here are the six core capabilities working together in Smart Study Companion:
> 1. Personalized Student Dashboard with workload ring and 7-day upcoming deadlines.
> 2. University and Subject Management across 32 subjects and 15 majors.
> 3. Study Tasks with deadlines, filters, and optional descriptions.
> 4. Interactive Quiz Practice supporting Standard, Rapid, Retake, and AI Quiz modes.
> 5. AI Tutor for academic explanations.
> 6. Time Schedule and Study Analytics for weekly planning and progress tracking.
>
> Now **J.N. Taj Oli** and I will walk through the live application."

**Transition:** J.N. Taj Oli advances to Slide 7.

---

## Slide 7 — Live Application Demonstration
**Presenter:** Nabin Khadka (`Full-Stack Developer & Live Product Demonstrator`) | **Computer Controller:** J.N. Taj Oli | **Duration:** ~1 min 55 sec

### Coordinated 10-Step Demonstration Sequence
1. **J.N. clicks `OPEN LIVE APPLICATION`** (`https://team-5-capstone-design-761v.vercel.app/`).
2. **Access the prepared demonstration account** *(do NOT expose passwords, API keys, or private student emails on screen)*.
3. **Open `Subjects & University`** — Nabin explains university, major, and enrolled subjects.
4. **Open `Dashboard`** — Nabin points out the workload ring, counters, and 7-day Upcoming Deadlines.
5. **Open `Study Tasks`** — J.N. creates a sample task and toggles completion; Nabin explains persistence.
6. **Open `Quiz Practice & Results`** — J.N. shows Standard / Rapid / AI Quiz modes *(note: if live AI Edge Function `generate-ai-quiz` is unavailable, use Standard/Rapid quiz or note curated fallback)*.
7. **Open `AI Tutor`** *(if approved and operational)* — Nabin explains academic Q&A support.
8. **Open `Time Schedule`** *(if approved)* — Nabin explains Daily/Weekly planning.
9. **Open `Study Analytics`** — Nabin shows updated completion metrics and streak tracking.
10. **J.N. switches back to PowerPoint Slide 8** and Nabin introduces **Prabin Rai**.

**Backup Plan:** If classroom Wi-Fi or live cloud services lag, J.N. switches to the pre-opened local preview tab or the backup screenshots (`docs/user_guide/screenshots/01–09`).

---

## Slide 8 — Software Testing and Quality Assurance
**Presenter:** Prabin Rai (`Software Tester`) | **Duration:** ~50 sec

> "Software testing and quality assurance were critical to keeping our claims honest and evidence-based.
>
> Across our team's local and mocked testing suites, **Vitest passed 105/105** (and **117/117** with Issue #127 fallback tests), **local PGlite WASM database tests passed 7/7**, and **mocked Playwright passed 14/14** in Week 13 (and **6/6** on Desktop Chrome on December 9).
>
> An independent reviewer from Team 4 (**DevyanaCT**, **Issue #118**) also passed **18/18** documentation and live UI checks without assistance. However, we strictly separate local and mocked passes from live cloud verification: live migrations `009`, `010`, and `012` are missing, Issue #127's live Edge Function returns `404` (with its fallback fix on branch `fix/127-ai-quiz-generation` pending merge and deploy), and direct authenticated JWT `DATA-01` and credentialed live Playwright remain **NOT RUN**.
>
> Therefore, our honest release status remains **NO-GO** pending live security and release verification. **Prince** will now conclude our presentation."

**Transition:** J.N. Taj Oli advances to Slide 9.

---

## Slide 9 — Project Outcomes, Future Direction and Conclusion
**Presenter:** Prince Karki (`Software Tester`) | **Duration:** ~40 sec

> "Smart Study Companion demonstrates how modern web technologies, cloud databases, and AI assistance can be combined into one integrated student platform.
>
> Beyond building features, our team gained practical experience in full-stack development, UI/UX design, database migrations, automated and manual testing, and honest security and release verification.
>
> Our immediate priority is completing live security verification (`JWT DATA-01`), database migration reconciliation, and official deployment synchronization, while future work focuses on deeper personalization and accessibility.
>
> We sincerely thank our professor for the guidance and feedback throughout this capstone project. We are Team 5 — thank you, and we welcome your questions!"
