# Smart Study Companion — User Guide

**Application:** Smart Study Companion (`StudySmart`) — Team 5  
**Repository:** [CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design)  
**Release Gate Status:** **NO-GO — Pending Live Security and Release Verification** *(feature expansion is paused; post-MVP features are clearly marked below).*

> **Screenshot Note:** All screenshots in this guide were captured genuinely from the local Vite production build (`origin/main` @ `3571265`) using sample preview data to illustrate the real interface without exposing any private student accounts or credentials.

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Getting Started](#2-getting-started)
3. [Subjects & University](#3-subjects--university)
4. [Dashboard](#4-dashboard)
5. [Study Tasks](#5-study-tasks)
6. [Study Analytics](#6-study-analytics)
7. [Quiz Practice & Results](#7-quiz-practice--results)
8. [AI Tutor (Post-MVP)](#8-ai-tutor-post-mvp)
9. [Time Schedule (Post-MVP)](#9-time-schedule-post-mvp)
10. [Settings, Theme & Logout](#10-settings-theme--logout)
11. [Troubleshooting](#11-troubleshooting)
12. [Known Limitations](#12-known-limitations)

---

## 1. Introduction

**Smart Study Companion (`StudySmart`)** is a browser-based study workspace for university students. It brings your university curriculum, study tasks, deadlines, quizzes, progress analytics, manual study schedules, and AI study assistance together in one place.

### Main Sidebar Navigation

Both the desktop sidebar and mobile menu drawer use the same 7-item order:

1. **Subjects & University**
2. **Dashboard** *(default page after signing in)*
3. **Study Tasks**
4. **Study Analytics**
5. **Quiz Practice & Results**
6. **Time Schedule** *(Post-MVP)*
7. **AI Tutor** *(Post-MVP)*

---

## 2. Getting Started

### Create a New Account

1. Open the app and click **Create Account** (or open `/auth/signup.html`).
2. Enter your **Full Name**, **Email**, **Password** (at least 8 characters with letters and numbers), and **Confirm Password**.
3. Click **Create Account**.
4. Check your email inbox if email verification is enabled, then return to the sign-in page.

### Sign In

1. Open the **Sign In** page (`/auth/login.html`).
2. Enter your **Email** and **Password** (click the eye icon if you want to view your password).
3. Click **Sign In**.
4. After signing in, first-time users complete **Subjects & University** onboarding; returning users land directly on **Dashboard**.

![Sign In Screen](user_guide/screenshots/01-login.png)

### Recover a Forgotten Password

1. On the **Sign In** page, click **Forgot password?** (`/auth/forgot-password.html`).
2. Enter your registered email address and click **Send Reset Link / Code**.
3. Follow the reset link or enter the 6-digit recovery code on the reset page (`/auth/reset-password.html`) to set a new password.
4. *(Note: Live email delivery depends on the active Supabase / Brevo SMTP configuration; see Section 11 if no email arrives.)*

---

## 3. Subjects & University

Use **Subjects & University** to set your academic profile and choose the subjects you are studying this semester.

1. Click **Subjects & University** in the left sidebar.
2. Under **Your Academic Institution**, select:
   - **Country / Region**
   - **University / College**
   - **Faculty / College School**
   - **Department / Major**
3. Under **Choose Your Subjects**, browse by curriculum chips (`Curriculum: ...`, `Core Courses`, `Electives`, `All Subjects`, etc.) or type in **Search subjects by name or topic...**.
4. Click any subject card (or press `Enter` / `Space` while focused) to select it.
   - To add all core courses for your selected major at once, click **Select All Core**.
   - Changing your faculty or major preserves your existing selected subjects instead of silently replacing them.
5. To remove an already-selected subject *(Post-MVP enhancement)*:
   - Click the selected card.
   - In the **Remove Subject?** confirmation dialog, click **Remove Subject** to confirm or **Cancel** to keep it. Removing a subject keeps your existing study tasks, quiz history, and schedules intact.
6. Click **Save & Continue to Dashboard** at the bottom right to save your academic profile and enrolled subjects.

![Subjects & University Screen](user_guide/screenshots/02-subjects-university.png)

---

## 4. Dashboard

**Dashboard** is your default landing page after login and gives you a quick overview of your workload.

- **Weekly Workload Banner:** Shows your overall completion ring (`% complete`), **pending** and **overdue** counters, and a quick **Take a quiz** button.
- **Summary Cards:** Displays **Total tasks**, **Completed**, and **Pending** counts.
- **Upcoming Deadlines (Next 7 Days):** Lists only pending tasks due from now through the next 7 days, sorted chronologically. Overdue tasks and tasks due more than 7 days away are excluded here (overdue tasks remain visible in **Study Tasks**).
- **Top Search Bar (`Search tasks or subjects...`):** Type any partial or full task name or subject name to immediately filter the **Upcoming Deadlines (Next 7 Days)** cards and update the deadline counter. Clear the box to restore all eligible upcoming deadlines.
- **Quick Topbar Buttons:** Click **Task Tracker** to jump to **Study Tasks**, or **+ New task** to open the task creation modal from any page.

![Student Dashboard Screen](user_guide/screenshots/03-dashboard.png)

---

## 5. Study Tasks

Use **Study Tasks** (`Study Task Tracker`) to manage all of your assignments and study items.

### Create a Task

1. Click **+ New task** in the top-right bar (or use the Quick Add form when available).
2. Choose a **Subject** from your enrolled subjects.
3. Enter the **Task Name**.
4. *(Optional — Post-MVP)* Add notes in **Task Description / Details** (up to 1,000 characters, with a live `0 / 1000` counter).
5. Pick a **Deadline** date and time.
6. Click **Save task**.

### Filter, Search, Complete, Edit, or Delete Tasks

1. Click **Study Tasks** in the sidebar.
2. Filter tasks using the status buttons (**All**, **Pending**, **Completed**), the **subject chips** (`All subjects` or a specific subject), or the top **Search tasks or subjects...** box.
3. Click the circular **check button** on the left of a task card to mark it completed (or click again to mark it pending).
4. Click the **pencil icon** (`Edit task`) to update the subject, title, description, or deadline.
5. Click the **trash icon** (`Delete task`) to remove a task.
6. For long task descriptions, click **Show more** / **Show less** on the task card to expand or collapse the notes.

![Study Task Tracker Screen](user_guide/screenshots/04-study-tasks.png)

---

## 6. Study Analytics

Click **Study Analytics** in the sidebar to review your task and quiz progress.

- **Overall Task Progress:** Displays completion percentage, total tasks, and **Completed / Pending / Overdue** progress bars.
- **Weekly Activity & Subject Breakdown:** Shows your recent study activity and progress per subject.
- **Study Streak & Daily Goal:** Tracks your current streak, daily task goal, and activity calendar *(requires migration `011` in live Supabase)*.
- **Quiz Performance:** Summarizes **Total Attempts**, **Average Score**, **Best Score**, and recent quiz results.

![Study Analytics Screen](user_guide/screenshots/05-study-analytics.png)

---

## 7. Quiz Practice & Results

Click **Quiz Practice & Results** in the sidebar to test your knowledge on enrolled subjects.

### Standard & Rapid Quiz

1. Ensure the **Standard & Rapid Quiz** tab is selected.
2. Choose a **Subject** and **Difficulty Level** (`All Difficulties (Mixed)`, `Easy`, `Medium`, or `Hard`).
3. Choose a mode:
   - **Start 15-question quiz** — Standard self-paced practice.
   - **Start rapid quiz · 10 questions / 30 sec** — Timed rapid practice.
4. Select your answer for each question and move through the quiz using **Next** / **Finish** (or click **Quit quiz** to exit early).
5. On the results screen, review your score and click **Retake Quiz** to practice the same mode again.

### AI Quiz Generator

1. Click the **AI Quiz Generator** tab.
2. Select an **Academic Subject**, enter a **Quiz Topic / Concept Prompt** (for example, `Binary Search Trees` or `Normalization`), pick a **Difficulty Level**, and choose **Number of Questions** (`5`, `10`, `15`, or `20`).
3. Click the generate button to create a custom quiz.
4. *(Status note: Live cloud AI Quiz persistence via migration `009` and the `generate-ai-quiz` Edge Function remains **UNVERIFIED** in production; see Section 12.)*

![Quiz Practice & Results Screen](user_guide/screenshots/06-quiz-practice.png)

---

## 8. AI Tutor *(Post-MVP)*

> **Scope Note:** **AI Tutor** is a **Post-MVP** feature (deferred outside the frozen MVP release gate). Live AI replies require migration `013_ai_tutor.sql`, the `ai-tutor-chat` Supabase Edge Function, and a configured `GEMINI_API_KEY`.

1. Click **AI Tutor** in the sidebar.
2. Choose your **Subject**, **Difficulty** (`Beginner`, `Intermediate`, `Advanced`), **Teaching Mode** (`Explain Concept`, `Step-by-Step Learning`, `Simple Example`, `Exam Preparation`, `Practice With Me`, `Hint Mode`, or `Summarize Topic`), and **Language** (`Auto`, `English`, `Korean`, `Nepali`, or `Hindi`).
3. Click one of the starter prompt cards or type your own question in the input box and press **Enter** (or click **Send**). Use `Shift + Enter` for a new line.
4. Use **+ New Conversation** to start a fresh thread, **Search conversations...** to find past chats, or **Practice This Topic** to jump to a quiz on the same subject.

![AI Tutor Screen](user_guide/screenshots/08-ai-tutor.png)

---

## 9. Time Schedule *(Post-MVP)*

> **Scope Note:** **Time Schedule** is a **Post-MVP** enhancement outside the frozen MVP release gate. Live cloud persistence requires migration `015_time_schedules.sql` and verified live RLS.

### View Your Schedule

1. Click **Time Schedule** in the sidebar.
2. Review the four overview cards at the top: **Today's Activities**, **Planned Study Time Today**, **Completed Today**, and **Upcoming Session**.
3. Switch between **Daily View** and **Weekly View** using the tabs, and navigate dates with the **<** / **>** arrows, **Today**, or the date picker.

### Add, Edit, Complete, or Delete a Schedule

1. Click **+ Add Schedule** (or the **+** button on any day column in Weekly View).
2. Fill in **Activity Title**, optional **Subject**, **Activity Type** (`Study Session`, `Assignment`, `Exam Preparation`, `Quiz Practice`, `Revision`, `Break`, `Personal Activity`, or `Other`), **Date**, **Start Time**, **End Time**, optional **Description / Notes**, and **Repeat** (`Does not repeat`, `Every day`, `Every week`, or `Selected weekdays` with optional end date).
3. Click **Save Schedule**.
   - If the session overlaps an existing activity, the **Schedule Conflict** dialog appears so you can click **Adjust Schedule** or **Save Anyway** without overwriting existing blocks.
4. Click the **check button** on any schedule card to mark it completed (or click again to undo).
5. Click the **pencil** or **trash** icon to edit or delete either a single occurrence or an entire recurring series.

![Time Schedule Screen](user_guide/screenshots/07-time-schedule.png)

---

## 10. Settings, Theme & Logout

All account and appearance controls live at the bottom of the left sidebar:

1. **Profile Settings:** Click the **gear icon** (`Profile Settings`) on your profile card to open the **Student Profile** modal.
   - Update your **Display name** and click **Save profile**.
   - Enter a **New password** (at least 8 characters) and click **Update password** to change your password.
2. **Light / Dark Mode:** Click **Dark mode** (or **Light mode**) at the bottom left of the sidebar to switch themes. Your preference is saved in your browser.
3. **Sign Out:** Click the **exit icon** (`Sign Out`) on your profile card to log out and return to the Sign In page.

![Student Profile Settings & Dark Mode](user_guide/screenshots/09-settings-dark-mode.png)

---

## 11. Troubleshooting

| Problem | Likely Cause | What to Do |
|---|---|---|
| **I did not receive a signup or password-reset email.** | Email may be in spam, or SMTP/confirm-email settings may not be active on the environment. | Check Spam/Junk, verify you typed your email correctly, and click **Resend** if shown. For local/disposable setups, follow [`docs/week_13/Setup_guide.md`](week_13/Setup_guide.md). |
| **My subject is missing from the task or quiz dropdown.** | Dropdowns list **enrolled subjects only**, not the entire 32-subject catalog. | Open **Subjects & University**, select the subject card, and click **Save & Continue to Dashboard**. |
| **An overdue task does not appear under "Upcoming Deadlines (Next 7 Days)".** | By design (Issue #101 fix), the Dashboard section only shows pending tasks due from now through the next 7 days. | Open **Study Tasks** (`Study Task Tracker`) to view, edit, or complete overdue tasks and tasks due more than 7 days away. |
| **My data disappeared on another browser or device.** | The app may be running in **Local Preview Mode** (`localStorage`) instead of a configured Supabase project. | Confirm `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured and that you signed in with the same account. |
| **AI Tutor or AI Quiz shows an error or quota message.** | Live Supabase Edge Functions (`ai-tutor-chat` / `generate-ai-quiz`), migrations (`009` / `013`), or `GEMINI_API_KEY` may not be active, or the daily limit was reached. | Use **Standard & Rapid Quiz** for offline/curated practice, or wait for the daily quota reset. |

---

## 12. Known Limitations

- **Release Decision:** The project's current release status remains **NO-GO — Pending Live Security and Release Verification**.
- **Post-MVP Feature Freeze:** Subject removal confirmation, sidebar navigation reordering, optional task descriptions (`014`), manual Time Schedule (`015`), and AI Tutor (`013`) are classified as **Post-MVP** enhancements outside the frozen MVP release gate. Further feature expansion is paused.
- **Pending Live Verifications:**
  - Live two-account Row Level Security (`DATA-01`) isolation verification remains **NOT RUN**.
  - Live Supabase migration parity (`009`, `010`, `012`, independent confirmation of `013`–`015`, and reconciling `016` references) remains **PENDING / BLOCKED**.
  - Full credentialed live Playwright execution (18 authenticated cases of the 24-case core suite) remains **NOT RUN**.
  - Official course Vercel deployment and exact deployed commit SHA ([Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59)) remain **PENDING / UNKNOWN**.
  - Independent UI-readability handoff retrial ([`HANDOFF-UI-01`](week_13/HANDOFF_ROUTE.md)) and formal 5/5 team approvals remain **PENDING / BLOCKED**.
- **Related Documentation:** See [`README.md`](../README.md), [`docs/week_13/weekly-report.md`](week_13/weekly-report.md), [`docs/week_13/Setup_guide.md`](week_13/Setup_guide.md), and [`docs/week_13/NABIN_PROFESSOR_FEEDBACK_RESPONSE.md`](week_13/NABIN_PROFESSOR_FEEDBACK_RESPONSE.md).
