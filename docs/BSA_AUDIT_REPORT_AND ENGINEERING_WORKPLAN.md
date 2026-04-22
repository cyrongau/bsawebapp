# Best Academy Digital Platform — Full Audit Report & Project Workplan

> **Date:** April 11, 2026  
> **Project:** Best Academy — Digital Learning & Management Ecosystem  
> **Codename:** "The Digital Athenaeum"  
> **Workspace:** `c:\dev\bsa-webapp`

---

## 1. Executive Understanding

Best Academy is an **A-Level educational institution based in Hargeisa** that requires a comprehensive digital transformation — moving from a static web presence into a **full-stack academic operating system**. This is not a simple website. It is a **multi-portal, multi-role digital ecosystem** integrating:

| System Layer | Description |
|---|---|
| **Public Platform** | Marketing landing page, admissions flow, curriculum showcase |
| **LMS** (Learning Management System) | Course catalog, library, enrollment, study materials |
| **SMS** (Student Management System) | Student dashboard, performance reporting, schedules |
| **Administrative Command** | Admin dashboard with institutional metrics and system health |
| **Faculty Portal** | Grade submissions, attendance, at-risk alerts |
| **AI Intelligence Layer** | LLM-powered assistants, analytics, content generation via OpenRouter |
| **Mobile Extension** | React Native apps for students and parents |

---

## 2. Design System Audit — "Pinnacle Academic"

![Brand Identity Design System](C:\Users\Debritongau\.gemini\antigravity\brain\95e8bb3c-3a2d-4529-9856-ac117b9909e9\brand-identity.jpg)

### 2.1 Color Palette (Strict Enforcement)

| Token | Hex | Usage |
|---|---|---|
| **Primary — Navy** | `#03244B` | Headers, navbars, primary buttons, dominant surface |
| **Secondary — Gold** | `#EDC54C` | CTAs, highlights, active states (sparingly) |
| **Tertiary — Deep Brown** | `#411900` | Accents, secondary highlights |
| **Neutral — Light** | `#F9F6F1` | Backgrounds, cards, input fields, dividers |

> [!IMPORTANT]
> Colors are **locked**. No introduction of new colors, no dilution with similar blues, no overuse of gold.

### 2.2 Typography

| Level | Font | Usage |
|---|---|---|
| **Headline** | Lexend (Bold) | Hero sections, major titles |
| **Body** | Lexend (Mid-weight) | Readable body content |
| **Label** | Inter | Inputs, buttons, metadata, smaller elements |

### 2.3 Spacing & Layout

- **Base unit:** 4px (allowed: 4, 8, 12, 16, 24, 32)
- **Border radius:** 4px only — no exceptions
- **Grid alignment** is mandatory across all screens

### 2.4 Micro-Interaction Rules

| Element | Behavior |
|---|---|
| **Hover (border)** | Low-opacity gold glow |
| **Card hover** | `translateY(-2px)` + shadow increase |
| **Popups** | Scale `0.98 → 1`, fade-in `150–200ms` |
| **Gradients** | Very slow (8–12s loops), hero/CTA sections only |
| **❌ Forbidden** | Bouncing, flashing, aggressive motion |

---

## 3. Prototype Screen Audit — All 17 Screens Analyzed

Below is a screen-by-screen breakdown of every prototype, grouped by functional module.

---

### Module A: Public Facing & Marketing

#### Screen 1 — Public Landing Page
- **Layout:** Full-width hero with "Registration Open" badge, large headline "Pioneering British Education in Hargeisa"
- **Hero Section:** Split — left: text + dual CTAs ("Apply for 2026 Intake →", "Explore Curriculum"); right: tall campus image
- **Features Section:** 3 icon cards (British Curriculum Excellence, Expert Faculty, Modern Facilities)
- **Academic Pathways:** Bento grid layout — Sciences (large card with image), Humanities (icon card), Business (accent card), Global Perspectives (text + image)
- **Admissions Steps:** 4-step numbered timeline (Online Inquiry → Entrance Examination → Academic Interview → Offer & Enrollment)
- **Footer:** Navy background, brand name, links (Privacy Policy, Terms, Campus Map, Staff Portal, Careers)
- **Nav:** "Best Academy" logo | Curriculum, LMS, Admissions, Dashboard | Bell, Avatar, "Apply Now" CTA

#### Screen 2 — Admissions Portal
- **Layout:** 3-column — left sidebar (Application Progress stepper: Personal Details → Academic History → Subject Selection → Documents), center form, right sidebar (FAQ accordion + campus image card)
- **Form Step 1:** Personal Information — Given Name, Family Name, Primary Email, DOB, Nationality, Home Address (Street, City, Postcode)
- **Actions:** "Save Draft" (text) | "Continue to Academics" (primary button)
- **Support sidebar:** "Need Assistance?" card with phone + email

---

### Module B: Authentication & Security

#### Screen 3 — Portal Login (Member)
- **Layout:** Centered card — left panel (navy, decorative, motivational copy "Pursue Academic Excellence"), right panel (form)
- **Fields:** Institutional ID, Security Access Key (password)
- **Options:** "Maintain persistent session" checkbox, "Forgot Password?" link
- **CTA:** "Authenticate Access" (full-width navy button)
- **Footer links:** Register for Enrollment, info/help/web icons
- **Footer bar:** Academic Vanguard brand + Privacy Policy, Terms, System Status, Security Audit

#### Screen 4 — System Admin Login
- **Layout:** Similar split card — left panel (navy, "Institutional Command Core", security badges: E2E Encryption, Audit Logging)
- **Fields:** Administrator ID, Security Passkey
- **Authorization notice:** "By proceeding, you confirm you are authorized…"
- **External Services:** SAML SSO + U2F Token buttons
- **CTA:** "Authenticate Access →"

#### Screen 5 — Account Registration
- **Layout:** Left panel (navy motivational), right panel (multi-step form: Step 01/03 — Identification)
- **Fields:** First Name, Last Name, Student ID / Application Number, Institutional Email, Create Secure Password (with strength meter)
- **Terms checkbox** + "Next Stage: Verify Academic Background →"
- **Left sidebar badges:** Institutional Security, Scholarship Ready

#### Screen 6 — Forgot Password
- **Layout:** Centered minimal card
- **Field:** Institutional Email
- **CTA:** "Send Reset Link →"
- **Success state:** Gold notification banner "Email Dispatched" with expiry info
- **Trust badges:** End-to-End Encrypted, MFA Compatible

#### Screen 7 — 2FA Verification
- **Layout:** Split — left (descriptive: "Security Verification" with badges), right (6-digit code entry boxes)
- **Badges:** Institutional Identity (AES-256), Temporary Session (10-min token)
- **CTA:** "Verify Identity →"
- **Timer:** Countdown (01:54) + "Request Resend"
- **Decorative:** Fingerprint watermark

---

### Module C: Learning Management System (LMS)

#### Screen 8 — LMS Course Catalog (Student View)
- **Header Section:** "Course Catalog" title + search bar + "All Departments" + "Year Group" filters
- **Course Grid:** 2×2 cards with category badges (SCIENCE, MATHEMATICS, HUMANITIES, BUSINESS), cover images, instructor name + avatar, status badges, "View Study Materials" links
- **Right Sidebar:** "Featured Materials" (downloadable PDFs/ZIPs) + "Winter Mock Exams" countdown card
- **Nav:** LMS active tab

#### Screen 9 — Course Library (Full Catalog)
- **Nav:** Library (active), My Learning, Reports | Search bar | Bell, Avatar, "Enroll Now"
- **Layout:** Left sidebar filters (Course Search, Categories with counts, Tuition Type: All/Free/Paid) + "Curated Path" promo card
- **Main grid:** Course cards with image, tags, instructor avatar + rating stars, title, description, price, CTA ("View Syllabus" or "Start Learning")
- **Featured card:** Horizontal layout for top-rated courses
- **Pagination:** Full pagination bar
- **Footer:** Multi-column with Academic, Resources, Newsletter signup

#### Screen 10 — Course Details
- **Hero:** Dark course image with "Certified Curriculum" badge, course title "Advanced Physics II", metadata pills (Duration: 24 Weeks, Level: Advanced/A2, Cohort: 15 Students)
- **Content sections:** Learning Objectives (3 numbered items) | Course Overview (with testimonial quote)
- **Curriculum Timeline:** Weekly breakdown (Weeks 1-6, 7-12, 13-18, 19-24)
- **Instructor Profile:** Photo + bio + credential badges ("120+ Published Papers", "Top 1% Educator Award")
- **Enrollment CTA Section:** Navy banner — "Ready to Master the Universe?" + "ENROLL NOW — $1,200" + "Schedule Consultation"

#### Screen 11 — Course Registration / Enrollment
- **Header:** "Academic Enrollment" + course title + price badge
- **Step indicator:** 1. Confirmation → 2. Student Profile → 3. Payment
- **Course summary card:** Image, start date, duration, exam board, delivery mode
- **Right sidebar:** "Enrollment Summary" (Course Fee + Admin Fee = Total), security badge, "Included Benefits" checklist, Admissions Advisor card
- **Student Details Form:** Legal Full Name, DOB, Previous Mathematics Grade
- **Prerequisite confirmation:** Checkbox
- **Actions:** "← Cancel Registration" | "Continue to Payment →"

---

### Module D: Student Portal

#### Screen 12 — Student Dashboard
- **Layout:** Left sidebar nav (Dashboard, My Courses, Schedule, Grades, Community) + main content + right sidebar
- **User header:** Search bar, notification bell (with badge), student name + ID + avatar
- **KPI Row:** 4 stat cards — Current GPA (3.92, +0.2), Attendance (98.4%, target 95%), Deadlines (03, Urgent), Credits Earned (120)
- **Enrolled Courses:** 3 course cards with icons, subject badges, descriptions, progress bars
- **Campus Activity Feed:** Faculty feedback items + community discussions (replies, "New Comment")
- **Right sidebar:** Today's Schedule (time blocks with status), "Next Study Sprint" CTA, Library hours card
- **Bottom sidebar:** Welcome message, "View Timetable", Settings, Support

#### Screen 13 — Performance Report
- **Layout:** Sidebar nav (Dashboard, Course Library, Progress Reports, Curriculum, Settings)
- **Header:** "Academic Vanguard Report" with Print PDF + Share Access actions
- **GPA Progression:** Line chart (3-year trajectory), current: 3.92
- **Right sidebar cards:** Attendance (98.4%), Credits Earned (142/180)
- **Subject-wise Mastery:** Table rows with subject icon, name, professor, letter grade, percentage bar
- **Faculty Commentary:** Professor quote card with "Excellence Award Candidate" badge
- **Upcoming Milestones:** Date cards
- **Parental Review Session:** Consultation booking with availability slots

---

### Module E: Administrative Command

#### Screen 14 — Admin Dashboard
- **Layout:** Left sidebar (Overview, User Management, Academic Progress, Communications, Financials, System Settings) + main content + right sidebar
- **Header:** "The Academic Vanguard - Administrative Portal" + secondary nav (Digital Athenaeum, Term Schedule, Faculty Directory, Resources) + Search + Dark mode toggle
- **KPI Row:** Active Students (4,822, +12%), Revenue Health ($1.24M), System Uptime (99.98%), Admissions (142 pending)
- **Top Performing Courses:** 2 image cards with enrollment count + avg grade
- **Recent Admin Actions:** Activity feed (financial reports, admissions, security patches)
- **Right sidebar:** System Health Core (server load, API response, cluster status), Admissions Pipeline (stages), Command Actions (Broadcast, Backup, Export Docs, Permissions)
- **Bottom sidebar:** "New Report" CTA, Help Center, Account

#### Screen 15 — Faculty Dashboard
- **Layout:** Same admin shell sidebar
- **Header:** Welcome message with pending submission count
- **KPI badges:** Dept. Avg GPA (4.2), Attendance Rate (98%)
- **My Classes:** 2 class cards (subject, schedule, student count, avg grade)
- **Student At-Risk Alerts:** Red alert card (attendance dropped) with "Schedule Intervention" CTA
- **Recent Submissions for Grading:** Student cards with "Grade Now" buttons
- **Right sidebar:** Faculty Announcements, Upcoming Tasks calendar
- **Bottom:** "New Report", Help Center, Account

---

### Module F: Error & Resilience Pages

#### Screen 16 — 404 Not Found
- **Layout:** Split — left (error heading + description + status code), right (illustrated tilted book "The Missing Volume")
- **Actions:** "Return Home" (navy), "View Course Catalog" (outlined)
- **Copy tone:** Academic/literary ("misplaced in our digital archives")

---

### Module G: Brand Identity Reference

#### Screen 17 — Brand Identity / Design System Reference
- Color palette swatches (Primary, Secondary, Tertiary, Neutral) with full tone scales
- Typography samples: Headline (Lexend), Body (Lexend), Label (Inter)
- Button variants: Primary, Secondary, Inverted, Outlined
- Component samples: Search input, navigation icons, edit/label/action icons

---

## 4. Technology Stack Audit (Enforced — Non-Negotiable)

### 4.1 Monorepo Structure

```
/apps
├── web/                # Next.js frontend
├── api/                # NestJS backend
├── mobile/             # React Native (Expo) — future phase

/packages
├── api-client/         # Shared Axios + interceptors
├── types/              # Shared TypeScript types
├── utils/              # Shared validators, formatters
├── config/             # Shared configuration
```

### 4.2 Stack Breakdown

| Layer | Technology | Notes |
|---|---|---|
| **Frontend (Web)** | Next.js (React) | SSR/SSG, Atomic Design |
| **Styling** | TailwindCSS | With design tokens mapped to Pinnacle system |
| **State** | Zustand + React Query | Client state + server state |
| **Backend** | NestJS | Modular architecture, DTO validation |
| **API Style** | REST (primary) | GraphQL optional |
| **Database** | PostgreSQL | Primary data store |
| **DB Access** | PostgREST | Rapid data exposure layer |
| **Caching** | Redis | Sessions, dashboard metrics, frequent queries |
| **Auth** | JWT | Access + Refresh tokens with rotation |
| **Roles** | RBAC | Admin, Faculty, Student, Parent |
| **2FA** | Required | Admin + financial + sensitive academic ops |
| **AI Gateway** | OpenRouter | Multi-model LLM access |
| **Queue** | BullMQ | Redis-based async job processing |
| **Deployment** | Docker | Containerized services (frontend, backend, db, redis) |
| **Environments** | dev → staging → production | Strict separation |

### 4.3 Code Quality Mandates

- Strict TypeScript (no `any`)
- Modular NestJS structure
- Reusable UI components (Atomic Design)
- Centralized constants and configuration
- No hardcoded values

---

## 5. AI Integration Layer Audit

### 5.1 Architecture

```
Client (Web/Mobile) → NestJS Backend (AI Module) → AI Service Layer → OpenRouter API → Selected LLM
```

### 5.2 Database Schema (9 Tables)

| Table | Purpose |
|---|---|
| `ai_models` | Dynamic model registry (multi-provider) |
| `ai_configurations` | Global settings (temperature, tokens, timeout) |
| `ai_feature_flags` | Module-level enable/disable |
| `ai_prompts` | Reusable prompt templates |
| `ai_requests` | Input tracking per user |
| `ai_responses` | Output storage |
| `ai_usage_logs` | Cost + token monitoring |
| `ai_conversations` | Chat session tracking |
| `ai_messages` | Chat message history |

### 5.3 AI Feature Scope

| Module | Features |
|---|---|
| **LMS** | Concept explanations, lesson summaries, practice questions, assignment hints, auto-grading |
| **Faculty** | Lesson note generation, quiz creation, curriculum structuring |
| **Admin** | Report generation, data summaries, insight extraction, at-risk prediction |
| **Support** | FAQ answering, navigation guidance, system help, escalation to human |
| **Communications** | Draft announcements, generate emails/SMS, parent updates |

### 5.4 Implementation Phases (AI-specific)

1. **Foundation:** AI module setup, OpenRouter integration, admin model control panel
2. **Core Features:** LMS assistant, admin reporting AI, content generation
3. **Advanced:** Predictive analytics, AI chat assistant, automation workflows

---

## 6. Mobile Expansion Audit

### 6.1 Strategy

- **One backend** (NestJS), **one database** (PostgreSQL), **multiple frontends** (Next.js web + React Native mobile)
- Mobile consumes **same REST APIs** — no separate backend
- Shared packages: `api-client`, `types`, `utils`

### 6.2 Key Mobile Rules

> [!WARNING]
> UI components MUST NOT be shared between web and mobile. Only design principles, colors, typography, and spacing are shared. All UI is rebuilt natively.

### 6.3 Mobile Phases

1. Setup Expo, integrate API client, implement auth
2. Student dashboard, course access, performance view
3. Notifications (FCM), real-time features (WebSocket chat)
4. Parent-specific features, offline capabilities

---

## 7. Risk Assessment & Open Questions

> [!CAUTION]
> The following items need clarification before execution begins:

| # | Question | Impact |
|---|---|---|
| 1 | **Is the web frontend sufficient for Phase 1, or is mobile simultaneous?** | Determines if we build in `/apps/mobile` now or later |
| 2 | **OpenRouter API key — is one available for development?** | Blocks AI module development |
| 3 | **Are there existing brand assets (logo SVG, campus photos)?** | Needed for landing page, 404 page, course cards |
| 4 | **Payment integration for course enrollment — what provider?** | Stripe? Local gateway? Affects enrollment flow |
| 5 | **Real student/course data for seeding, or use mock data?** | Affects how realistic the prototype will look |
| 6 | **Is there a staging/production server environment specified?** | Docker compose setup depends on this |
| 7 | **TailwindCSS version preference?** | Docs specify TailwindCSS — need to confirm v3 vs v4 |
| 8 | **Lexend vs Inter font discrepancy** — Brand image shows Lexend for headlines but docs say Inter only. Which is authoritative? | Affects entire typography system |

---

## 8. Comprehensive Project Workplan

### Phase 0 — Project Scaffolding & Infrastructure (Week 1)

| Task | Description |
|---|---|
| 0.1 | Initialize monorepo structure (`/apps/web`, `/apps/api`, `/packages/*`) |
| 0.2 | Setup Next.js web app with TypeScript |
| 0.3 | Setup NestJS backend with TypeScript (strict mode) |
| 0.4 | Configure TailwindCSS with Pinnacle Academic design tokens |
| 0.5 | Setup PostgreSQL database + initial schema |
| 0.6 | Setup Redis for caching |
| 0.7 | Docker Compose configuration (web, api, db, redis) |
| 0.8 | Configure environment separation (dev, staging, prod) |
| 0.9 | Create shared packages (`types`, `api-client`, `utils`, `config`) |
| 0.10 | Setup ESLint, Prettier, commit hooks |

---

### Phase 1 — Design System Foundation (Week 2)

| Task | Description |
|---|---|
| 1.1 | Implement Pinnacle Academic design tokens in Tailwind config |
| 1.2 | Create base typography components (Headline, Body, Label) |
| 1.3 | Build Atomic UI components — Buttons (Primary, Secondary, Inverted, Outlined) |
| 1.4 | Build Input components (text, password, select, date, checkbox) |
| 1.5 | Build Card component system (with hover elevation) |
| 1.6 | Build Navigation — TopNav (desktop) + BottomNav (mobile responsive) |
| 1.7 | Build Footer component (multi-layout) |
| 1.8 | Build micro-interaction system (hover glows, card lifts, popup animations) |
| 1.9 | Build gradient system (slow hero/CTA gradients) |
| 1.10 | Build layout primitives (grid, sidebar layouts, multi-column) |

---

### Phase 2 — Public Platform & Authentication (Weeks 3–5)

| Task | Description |
|---|---|
| **Public Pages** | |
| 2.1 | Build Public Landing Page (hero slider, features, academic pathways bento, admissions steps, footer) |
| 2.2 | Build Course Catalog page (public view) |
| 2.3 | Build Admissions Portal (multi-step form: Personal → Academic → Subject → Documents) |
| **Auth System** | |
| 2.4 | Backend: Auth module (JWT + refresh token rotation, RBAC) |
| 2.5 | Backend: User entity + roles (Admin, Faculty, Student, Parent) |
| 2.6 | Build Portal Login page (member) — pixel-accurate to prototype |
| 2.7 | Build System Admin Login page — with SAML SSO + U2F placeholders |
| 2.8 | Build Account Registration page (3-step: Identification → Academic → Verification) |
| 2.9 | Build Forgot Password / Account Recovery page (with success state) |
| 2.10 | Build 2FA Verification page (6-digit code entry + countdown timer) |
| 2.11 | Backend: 2FA implementation (TOTP or SMS-based) |
| 2.12 | Build 404 Not Found page |
| 2.13 | Build System Maintenance page |

---

### Phase 3 — LMS Core (Weeks 6–9)

| Task | Description |
|---|---|
| **Backend** | |
| 3.1 | Data modeling: Course → Modules → Lessons entity relationships |
| 3.2 | Course CRUD API (create, read, update, archive) |
| 3.3 | Course enrollment API with prerequisite validation |
| 3.4 | Study materials upload/download API (PDF, Video, Notes) |
| 3.5 | Course search + filtering + pagination API |
| **Frontend** | |
| 3.6 | Build LMS Course Catalog page (student enrolled view) |
| 3.7 | Build Course Library page (full catalog with filters, grid/list toggle, pagination) |
| 3.8 | Build Course Details page (hero, objectives, timeline, instructor, enrollment CTA) |
| 3.9 | Build Course Registration/Enrollment flow (3-step: Confirmation → Profile → Payment) |
| 3.10 | Integrate file downloads + materials sidebar |

---

### Phase 4 — Student Portal & Performance (Weeks 10–13)

| Task | Description |
|---|---|
| **Backend** | |
| 4.1 | Student dashboard aggregation API (GPA, attendance, deadlines, credits) |
| 4.2 | Performance reporting engine (GPA calculation, attendance %, subject mastery) |
| 4.3 | Schedule/timetable API |
| 4.4 | Campus activity feed API |
| 4.5 | Faculty commentary system |
| **Frontend** | |
| 4.6 | Build Student Dashboard (KPI row, enrolled courses, activity feed, schedule sidebar) |
| 4.7 | Build Performance Report page (GPA chart, subject mastery, faculty commentary, milestones) |
| 4.8 | Build Parental Review Session booking UI |
| 4.9 | Build Grades view |
| 4.10 | Build Schedule/Timetable view |
| 4.11 | Build Community/Discussion view |

---

### Phase 5 — Administrative & Faculty Command (Weeks 14–17)

| Task | Description |
|---|---|
| **Backend** | |
| 5.1 | Admin dashboard metrics API (active students, revenue, uptime, admissions) |
| 5.2 | System health monitoring endpoints |
| 5.3 | Admissions pipeline API |
| 5.4 | Faculty grade submission API |
| 5.5 | Attendance marking API |
| 5.6 | At-risk student detection engine |
| 5.7 | Administrative action logging |
| **Frontend** | |
| 5.8 | Build Admin Dashboard (KPIs, top courses, admin actions, system health, pipeline, command actions) |
| 5.9 | Build Faculty Dashboard (classes, at-risk alerts, grading queue, announcements, tasks calendar) |
| 5.10 | Build User Management screens |
| 5.11 | Build Communications module |
| 5.12 | Build Financials module |
| 5.13 | Build System Settings |

---

### Phase 6 — AI Intelligence Layer (Weeks 18–22)

| Task | Description |
|---|---|
| **Foundation** | |
| 6.1 | Implement AI database schema (all 9 tables) |
| 6.2 | Build NestJS AI module (`/apps/api/src/modules/ai`) |
| 6.3 | OpenRouter integration service |
| 6.4 | Dynamic model selection + fallback logic |
| 6.5 | Admin AI control panel (model selection, temperature, tokens, feature flags) |
| **Core Features** | |
| 6.6 | LMS Student Learning Assistant (explain, summarize, practice questions) |
| 6.7 | Faculty content generation (lesson notes, quiz generation) |
| 6.8 | Admin reporting AI (report generation, data summaries) |
| **Advanced** | |
| 6.9 | AI Chat Assistant (multi-role: student/parent/staff) |
| 6.10 | Predictive analytics (at-risk identification, performance forecasting) |
| 6.11 | Communication automation (announcements, emails) |
| 6.12 | AI usage dashboard + cost monitoring |

---

### Phase 7 — Polish, Testing & Deployment (Weeks 23–26)

| Task | Description |
|---|---|
| 7.1 | Full accessibility audit (contrast, semantic HTML, keyboard nav, screen readers) |
| 7.2 | Responsive testing across all breakpoints |
| 7.3 | Performance optimization (lazy loading, Redis caching, N+1 elimination) |
| 7.4 | Error handling audit (all API error formats, UI fallbacks) |
| 7.5 | Security audit (input sanitization, rate limiting, API key protection) |
| 7.6 | Docker production build optimization |
| 7.7 | Staging deployment + UAT |
| 7.8 | Production deployment |

---

## 9. Execution Protocols Summary

> [!IMPORTANT]
> These protocols are **non-negotiable** and will be followed throughout every phase:

1. **Prototype Supremacy Rule** — `/docs/prototype` is the single source of truth. No improvised layouts.
2. **Feature-First Research** — Before coding any feature: define purpose, users, data flow, edge cases.
3. **Industry Research** — Research LMS standards, SMS best practices, education UX patterns before implementation.
4. **Data Model First** — Define entities, relationships, and constraints before writing API code.
5. **API Contract First** — Define endpoints + DTOs before implementation.
6. **Layer-by-Layer Build** — Schema → Backend module → API → Frontend UI → Integration.
7. **Design System Compliance** — Every pixel must adhere to the Pinnacle Academic system.
8. **No Hardcoded Values** — Use centralized constants and configuration.
9. **Strict TypeScript** — No `any` types.
10. **Pagination Always** — Every list endpoint must support pagination.

---

## 10. Estimated Timeline

| Phase | Duration | Cumulative |
|---|---|---|
| Phase 0 — Scaffolding | 1 week | Week 1 |
| Phase 1 — Design System | 1 week | Week 2 |
| Phase 2 — Public + Auth | 3 weeks | Week 5 |
| Phase 3 — LMS Core | 4 weeks | Week 9 |
| Phase 4 — Student Portal | 4 weeks | Week 13 |
| Phase 5 — Admin + Faculty | 4 weeks | Week 17 |
| Phase 6 — AI Layer | 5 weeks | Week 22 |
| Phase 7 — Polish + Deploy | 4 weeks | Week 26 |
| **Total** | **~26 weeks** | |

> [!NOTE]
> Mobile expansion (React Native) is scoped as a **future phase** beyond the core web platform, unless the user specifies otherwise. The monorepo architecture and shared packages are designed to accommodate this seamlessly.

---

## 11. Deliverables Checklist

- [x] Monorepo with Next.js + NestJS + PostgreSQL + Redis
- [/] 17 pixel-accurate screens implemented
- [x] Full RBAC authentication logic
- [/] LMS with course catalog, library, details, enrollment
- [/] Student dashboard + performance reporting
- [ ] Admin dashboard + faculty portal
- [ ] AI intelligence layer with OpenRouter
- [x] Docker deployment configuration
- [x] Responsive design (desktop + mobile web)
- [ ] Accessibility compliance
- [x] Custom error pages (404, maintenance)
