# Smart Study Companion
## Transforming Academic Planning into Intelligent Learning

**Final Capstone Presentation — Team 5**

**Institution:** Ulsan College  
**Format:** Technical Presentation and Live Product Demonstration  
**Duration:** Approximately 7–8 minutes, followed by Q&A  
**Presentation Coordinator:** Prince Karki

## Presentation Responsibilities

| Member | Project Role | Presentation Responsibility |
| --- | --- | --- |
| Prince Karki | Software Tester | Project introduction, objectives and conclusion |
| J.N. Oli | UI/UX Designer and Frontend Developer | Design presentation and live demonstration coordination |
| Sumit Adhikari | Database Developer and Manager | Database architecture, integration and security |
| Nabin Khadka | Full-Stack Developer | Technical implementation and live product demonstration |
| Prabin | Software Tester | Software testing and quality assurance |

---

## Prince Karki

*Professional, confident and engaging.*

### Slide 1 · Project Introduction

**On screen** — Smart Study Companion: Organize, Learn and Achieve.

> Good afternoon, respected professor and fellow students.
>
> We are Team 5, and today we are presenting our capstone project, Smart Study Companion.
>
> University students manage multiple subjects, assignments, examination schedules and learning resources. However, these activities are often distributed across different platforms.
>
> This creates unnecessary complexity in students' daily academic lives.
>
> Smart Study Companion was developed to address this problem through an integrated academic management and learning platform.

### Slide 2 · Problem Statement and Project Objectives

**On screen**

- Centralized academic management
- Personalized study planning
- Interactive quiz practice
- AI-assisted learning
- Academic progress monitoring

> Our primary objective was to develop a platform that combines academic organization with interactive learning support.
>
> Smart Study Companion allows students to manage their academic profiles, organize study tasks, practice quizzes and monitor their progress within a single application.
>
> We also incorporated AI-assisted learning capabilities to support students when studying independently.
>
> Our focus throughout development was usability, functionality, personalization and reliable data management.
>
> To explain how these objectives are reflected in our interface, I would like to invite J.N. Oli.

---

## J.N. Oli

*Professional, design-focused and clear.*

### Slide 3 · UI/UX Design and Frontend Development

**On screen** — Designed around the student experience.

- Responsive interface
- Consistent navigation
- Light and dark themes
- Organized academic workflows
- User-friendly interactions

>
> As a UI/UX designer and frontend developer, my responsibility was to translate the project's functionality into a clear and accessible user experience.
>
> We designed the interface around students' daily academic activities, allowing them to navigate efficiently between their subjects, dashboard, study tasks, quizzes and learning tools.
>
> Particular attention was given to navigation consistency, responsive layouts, visual hierarchy and light and dark mode compatibility.
>
> During development, we also reviewed usability issues and improved interface behavior through testing and feedback.
>
> Our design objective was not simply to create an attractive application, but to reduce complexity and make academic activities easier to complete.
>
> Behind this interface is a structured database and backend service. Sumit will now explain that architecture.

**Presentation coordination:**  
After completing this section, remain at the computer to manage slides, application navigation and projector output throughout the presentation.

---

## Sumit Adhikari

*Technically precise, organized and confident.*

### Slide 4 · Database and System Architecture

**On screen**

| Layer | Technology |
| --- | --- |
| Frontend | HTML, CSS, JavaScript and Vite |
| Backend Services | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| Security | Row Level Security |
| Deployment | Vercel |
| Version Control | Git and GitHub |

**Architecture**

User → Frontend → Supabase Services → PostgreSQL

>
> Smart Study Companion uses a cloud-based architecture, with Supabase providing authentication and database services.
>
> As the database developer and manager, my responsibilities include database schema development, data relationships, migration management and database security verification.
>
> PostgreSQL stores academic information such as user profiles, universities, subjects, study tasks and quiz records.
>
> Additional database structures support AI Tutor conversations, task descriptions and study scheduling.
>
> Supabase connects these records with the frontend, allowing students to retrieve and manage their academic information.
>
> We use Row Level Security policies to restrict access to private user data according to authenticated identities.
>
> We have also worked on database migrations and verification to support reliable data persistence and security.
>
> Complete live security verification remains an outstanding release requirement in our last recorded assessment.
>
> Nabin will now demonstrate how these technologies operate together within the application.

---

## Nabin Khadka

*Confident, technically knowledgeable and product-focused.*

### Slide 5 · Full-Stack Development and Live Product Demonstration

**Project role:** Full-Stack Developer  
**Presentation role:** Live Product Demonstrator  
**Computer Controller:** J.N. Oli

>
> As the full-stack developer, my responsibility was to develop and integrate the frontend and backend functionality of Smart Study Companion.
>
> Rather than explaining every feature separately, I will demonstrate a typical student workflow through our application.

### Demonstration 1 · Authentication

**Oli's action:** Open the application and access the prepared demonstration account.

> The workflow begins with user authentication.
>
> Each student can access a personalized workspace associated with their account.

### Demonstration 2 · Subjects and University

**Oli's action:** Open Subjects & University.

> Students can configure their academic profile by selecting their university, major and subjects.
>
> This information provides the foundation for personalized academic organization within the platform.

### Demonstration 3 · Dashboard

**Oli's action:** Open the Dashboard.

> The dashboard serves as the central academic overview.
>
> Students can access important study information, upcoming deadlines and progress indicators from a single interface.

### Demonstration 4 · Study Task Management

**Oli's action:** Create a sample study task.

> The Study Tasks feature allows students to organize assignments and academic responsibilities.
>
> Tasks can be created, updated and managed according to their deadlines and academic requirements.
>
> The application connects these actions with the database to maintain saved information.

### Demonstration 5 · Quiz Practice

**Oli's action:** Open Quiz Practice and demonstrate a sample question.

> Quiz Practice provides an interactive environment for examination preparation.
>
> Students can practice questions, review their performance and identify areas that require further improvement.
>
> The platform also supports AI-generated quiz functionality, subject to service availability.

### Demonstration 6 · AI Tutor

**Oli's action:** Open AI Tutor and enter a prepared academic question, if approved for the demonstration.

> AI Tutor extends the application beyond traditional academic management.
>
> Students can ask academic questions and receive AI-assisted explanations to support independent learning.
>
> For example, a computer science student can request a simple explanation of a binary search tree.

### Demonstration 7 · Time Schedule

**Oli's action:** Open Time Schedule if approved within the final demonstration scope.

> The Time Schedule feature allows students to organize their study sessions and plan their academic activities.
>
> This connects academic task management with practical time planning.

### Demonstration 8 · Analytics

**Oli's action:** Open Analytics.

> Finally, the Analytics section allows students to review their recorded learning activities and academic progress.
>
> Together, these features demonstrate how Smart Study Companion combines academic management, interactive practice and intelligent learning support.
>
> From a development perspective, our main achievement was integrating these functionalities into a unified application.
>
> Prabin will now explain how we evaluated the quality and reliability of our system.

**Oli's action:** Return to the presentation slides.

---

## Prabin

*Analytical, evidence-focused and professional.*

### Slide 6 · Software Testing and Quality Assurance

**On screen** — Functionality, reliability and continuous improvement.

| Testing Area | Verification Focus |
| --- | --- |
| Authentication | Login and session behavior |
| Functional Testing | Subjects, tasks and quizzes |
| UI/UX Testing | Navigation and responsiveness |
| Regression Testing | Previously reported defects |
| Database Verification | Data persistence and access controls |
| Release Verification | Deployment and handoff readiness |

>
> Developing an application is only one part of software engineering. Ensuring that it behaves as expected is equally important.
>
> As part of the testing team, our responsibility was to evaluate application functionality, identify defects and support improvements.
>
> We conducted functional testing across important workflows, including authentication, academic profile management, study tasks and quiz practice.
>
> We also reviewed responsive layouts, navigation behavior and previously reported issues.
>
> GitHub issues were used to document defects, reproduction steps, expected behavior and supporting evidence.
>
> Our testing process helped the development team identify problems and improve application reliability.
>
> However, we distinguish successfully verified functionality from outstanding release checks, including complete live end-to-end testing and two-account database security verification.
>
> This approach ensures that our evaluation is based on evidence rather than assumptions.
>
> Prince will now conclude our presentation.

---

## Prince Karki

*Confident, reflective and purposeful.*

### Slide 7 · Project Outcomes, Future Direction and Conclusion

**On screen** — Academic organization meets intelligent learning.

>
> Smart Study Companion demonstrates how modern web technologies, cloud databases and artificial intelligence can be combined to address practical challenges in education.
>
> Our project brings academic management and personalized learning support into one integrated platform.
>
> Throughout development, we gained practical experience in full-stack development, user interface design, database management, cloud integration, software testing and collaborative development.
>
> Beyond implementing features, we learned the importance of system integration, technical documentation, security verification and responsible software development.
>
> Our immediate priority is to complete the outstanding verification requirements and strengthen the reliability of the existing system.
>
> In the future, Smart Study Companion could be improved through enhanced personalization, accessibility and feedback from real student users.
>
> We would like to express our sincere appreciation to our professor for the guidance and feedback throughout this capstone project.
>
> We are Team 5, and this is Smart Study Companion.
>
> Thank you for your attention. We are happy to answer your questions.

---

## Live Demonstration Coordination

| Sequence | Nabin's Responsibility | Oli's Responsibility |
| --- | --- | --- |
| 1 | Explain authentication | Access demonstration account |
| 2 | Explain academic personalization | Open Subjects & University |
| 3 | Explain academic overview | Open Dashboard |
| 4 | Explain task management | Create a sample task |
| 5 | Explain quiz functionality | Demonstrate Quiz Practice |
| 6 | Explain AI-assisted learning | Demonstrate AI Tutor if approved |
| 7 | Explain study planning | Open approved Time Schedule |
| 8 | Explain academic progress | Open Analytics |
| 9 | Introduce the testing section | Return to presentation slides |

## Questions and Answers

| Question Category | Responsible Member |
| --- | --- |
| Project objectives and educational value | Prince Karki |
| Full-stack development and system integration | Nabin Khadka |
| UI/UX design and frontend development | J.N. Oli |
| Database architecture and security | Sumit Adhikari |
| Software testing and quality assurance | Prince Karki / Prabin |

## Demonstration Preparation

- [ ] Confirm the final approved demonstration scope.
- [ ] Prepare a working demonstration account.
- [ ] Prepare academic profile and subject information.
- [ ] Prepare sample tasks and quiz records.
- [ ] Verify authentication and database connectivity.
- [ ] Verify all selected demonstration workflows.
- [ ] Prepare backup screenshots or recordings.
- [ ] Confirm individual contribution statements.
- [ ] Rehearse speaker transitions.
- [ ] Rehearse computer coordination.
- [ ] Confirm current testing and release verification results.

## Presentation Guidelines

- Speak naturally instead of reading every sentence.
- Face the audience while explaining the application.
- Keep technical explanations clear and concise.
- Demonstrate actual implemented functionality.
- Do not claim unverified features or test results as completed.
- Keep features outside the approved final scope out of the demonstration.
- Clearly distinguish live results from backup evidence.

---

**Smart Study Companion — Team 5**  
**Ulsan College | Fall 2026 Capstone Design**

**Organize Smarter. Learn Better. Achieve More.**
