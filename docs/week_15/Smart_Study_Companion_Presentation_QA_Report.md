# Smart Study Companion — Final Presentation QA Report

- **Deliverables Folder:** `/Users/khadkanabin/Desktop/Smart_Study_Companion_Team5_Presentation/`
- **Date Verified:** December 10, 2026
- **Source Repository Revision:** `de058c0` (`origin/main`) + `e0a7df0` (`origin/fix/127-ai-quiz-generation`) + `5013a41` (`origin/docs/week14-documentation`)
- **Theme & Format:** 16:9 Widescreen (`13.333 × 7.5 in`), Navy (`#0F2744`), White (`#FFFFFF`), Slate (`#475569`), Teal (`#0D9488`), `Segoe UI`

---

## 1. Deliverables Generated

| File | Status | Verification |
|---|---|---|
| `Smart_Study_Companion_Final_Presentation_Team5.pptx` | **CREATED** | Editable 9-slide PowerPoint deck (`python-pptx` verified: 9 slides, `13.333 × 7.5 in`, speaker notes on all 9 slides, 3 clickable link targets on Slide 7) |
| `Smart_Study_Companion_Final_Presentation_Team5.pdf` | **CREATED** | 9-page 16:9 matching PDF exported via Chrome headless (`2.7 MB`, clickable links on Slide 7) |
| `Smart_Study_Companion_Presentation_Speaker_Notes.md` | **CREATED** | Complete speaker notes organized by presenter, slide, transitions, and 10-step demo sequence |
| `Smart_Study_Companion_Presentation_QA_Report.md` | **CREATED** | This verification report |

---

## 2. Visual Quality Verification (Rendered PNG Inspection)

All 9 rendered slides (`slide_1.png` through `slide_9.png`) were visually inspected:

| Slide | Visual Check | Overflow / Overlap | Screenshots / Visuals |
|---|---|---|---|
| **Slide 1** (Cover) | Clean navy layout, SSC logo, team table, presenter line, footer | None | Genuine `03-dashboard.png` (`1440×900` aspect ratio preserved) |
| **Slide 2** (Problem & Objectives) | 5 icon cards + unification diagram | None | Custom flat PNG icons + SSC logo |
| **Slide 3** (UI/UX & Frontend) | 6 sentence bullets + Desktop Light/Dark + Mobile frame | None | Genuine `03-dashboard.png`, `09-settings-dark-mode.png`, `after-schedule-mobile.png` |
| **Slide 4** (Database & Architecture) | 6 sentence bullets + 4-node architecture flow + RLS highlights + 7 tech pills | None | Vector diagram + RLS/Edge Function highlights |
| **Slide 5** (Full-Stack Development) | 6 sentence bullets + scope pill + integration flow + 2 screenshots + highlights | None | Genuine `02-subjects-university.png`, `04-study-tasks.png` |
| **Slide 6** (Core Features 2×3 Grid) | 6 feature cards in clean 2×3 layout with icons and screenshots | None | 6 genuine screenshots (`03`, `02`, `04`, `06`, `08`, `05`) |
| **Slide 7** (Live Demo) | 6 sentence bullets + `OPEN LIVE APPLICATION` button + QR code + Dashboard + bottom URL bar | None | Genuine `03-dashboard.png` + functional QR code (`https://team-5-capstone-design-761v.vercel.app/`) |
| **Slide 8** (Testing & QA) | 6 sentence bullets + scope note + 7-row executed verification summary + 3 regression thumbnails | None | Genuine `bug96`, `bug97`, `bug101` post-fix screenshots |
| **Slide 9** (Outcomes & Conclusion) | Merged 5 sentence bullets + prominent tagline card + Thank You / Q&A card | None | Custom SSC logo matching Slide 1 navy/teal theme |

---

## 3. Content Accuracy & Presenter Order Verification

- **Exact 9 slides:** Confirmed (`9/9`).
- **Max 5–6 short bullets per content slide:** Confirmed (`Slide 2: 5`, `Slide 3: 6`, `Slide 4: 6`, `Slide 5: 6`, `Slide 6: 6 cards`, `Slide 7: 6`, `Slide 8: 6`, `Slide 9: 5`).
- **Exact presenter order & roles:**
  1. Prince Karki (`Software Tester`) — Slides 1–2
  2. J.N. Taj Oli (`UI/UX Designer & Frontend Developer` + Computer Controller) — Slide 3
  3. Sumit Adhikari (`Database Developer & Manager`) — Slide 4
  4. Nabin Khadka (`Full-Stack Developer` + Live Demonstrator) — Slides 5–7
  5. Prabin Rai (`Software Tester`) — Slide 8
  6. Prince Karki (`Software Tester`) — Slide 9
- **Core MVP vs. Post-MVP distinction:** Explicitly maintained on Slide 5 and in speaker notes.
- **Testing & Release Honesty:**
  - Local/mocked metrics (`Vitest 105/105` baseline / `117/117` with `#127`, `Local PGlite 7/7`, `Mocked Playwright 14/14` Week 13 / `6/6` Dec 9) are explicitly labeled as local/mocked.
  - External Team 4 review (`18/18 PASS`, Issue `#118`) is attributed to `DevyanaCT` (Team 4), with `6` setup checks and live RLS marked `NOT RUN`.
  - Slide 8 displays only genuinely executed verification runs (`PASS` / `EXECUTED`) with an explicit **Testing Scope Note** stating that live cloud migration parity and live client-JWT security remain under final release review (without fabricating passes for unrun live tests).

---

## 4. Hyperlink & QR Verification

- **PPTX Slide 7:** Python inspection confirmed `https://team-5-capstone-design-761v.vercel.app/` attached to:
  1. The `OPEN LIVE APPLICATION ↗` button shape (`click_action.hyperlink.address`)
  2. The button text run (`run.hyperlink.address`)
  3. The bottom `Live Application URL` text run (`run.hyperlink.address`)
- **PDF Slide 7:** Exported from `<a href="https://team-5-capstone-design-761v.vercel.app/">` anchors in HTML via Chrome headless.
- **QR Code:** Encodes `https://team-5-capstone-design-761v.vercel.app/` directly.

---

## 5. Missing Evidence & Outstanding Limitations

1. **Microsoft PowerPoint desktop open check:** Microsoft PowerPoint is not installed in `/Applications` on this Mac, so the `.pptx` was structurally verified with `python-pptx` (`9` slides, shapes, notes, links) while visual rendering + PDF export were verified via Chrome headless using identical layout coordinates and assets. Open the `.pptx` once in PowerPoint or Keynote before class to confirm font substitution if `Segoe UI` is not installed on the classroom PC.
2. **Live deployment & Supabase gaps (unchanged from Week 14):**
   - Official course-org Vercel connection (`Issue #59`) remains pending; current live URL (`223ab15`) deploys from personal fork and predates `PR #121` and `fix/127-ai-quiz-generation` (`e0a7df0`).
   - Live `generate-ai-quiz` Edge Function (`404`), migrations `009`/`010`/`012`/`016`, direct JWT `DATA-01`, and credentialed live Playwright remain open.
