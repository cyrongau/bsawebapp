Best Academy Digital Platform
AI Engineering Execution Guide (Strict Protocol)
1. Core Mandate (Non-Negotiable)

You are building a production-grade academic ecosystem, not a prototype.

You MUST:

Follow prototype designs in /docs/prototype pixel-accurately
Adhere strictly to the Pinnacle Academy Design System.
Perform feature-level research before implementation
Maintain clean architecture and scalability from day one

If any of the above is violated, you are building technical debt.

2. Design Compliance Rules (UI/UX Authority Layer)
2.1 Prototype Supremacy Rule
The /docs/prototype directory is the single source of truth for UI
DO NOT improvise layouts
DO NOT introduce new spacing, colors, or flows unless:
It solves a real usability issue
AND is approved by design rules
2.2 Design System Enforcement

You MUST implement:

Color Palette
Navy: #03244B
Gold: Accent usage only (CTAs, highlights)
Typography
Font: Inter
Strong hierarchy (H1–H6 strictly enforced)
Spacing System
4px base unit (4, 8, 12, 16, 24, 32…)
Border Radius
4px ONLY (no deviations)
2.3 Micro-Interaction Rules (Subtle, Not Distracting)

You MUST include:

Hover border glow (low opacity gold)
Card hover:
Slight elevation (translateY(-2px))
Soft shadow increase
Animated gradients:
Very slow (8–12s loop)
Used sparingly (hero sections, CTA highlights)
Popups:
Scale from 0.98 → 1
Fade-in (150–200ms)

❌ DO NOT:

Use loud animations
Use bouncing or exaggerated motion
Overload transitions
3. Architecture Blueprint (Enforced Stack)
3.1 Frontend
Framework: React (with Next.js recommended)
State Management: React Query + Zustand
Styling: TailwindCSS (with design tokens)
Component System: Atomic Design
3.2 Backend
Framework: NestJS (modular architecture)
API Style:
REST (primary)
GraphQL optional (only if justified)
3.3 Database Layer
Primary DB: PostgreSQL
API Layer: PostgREST (for rapid data exposure where applicable)
Caching: Redis
3.4 Authentication & Security
JWT-based authentication
Refresh token strategy (rotation enforced)
Role-Based Access Control (RBAC):
Admin
Faculty
Student
Parent
2FA required for:
Admin
Financial operations
Sensitive academic actions
3.5 DevOps & Deployment
Docker (mandatory)
Containerized services:
frontend
backend
db
redis
Environment separation:
dev
staging
production
4. Feature Development Protocol (Critical)

Before writing ANY code, you MUST:

Step 1: Feature Breakdown
Define:
Purpose
Users
Data flow
Edge cases
Step 2: Industry Research (Mandatory)

You MUST research:

LMS standards (e.g. Moodle-like flows)
SMS best practices
UX patterns for education systems

Examples:

Course enrollment flows
Grade reporting standards
Attendance tracking systems
Step 3: Data Modeling

Define:

Entities
Relationships
Constraints

Example:

Student ↔ Courses (Many-to-Many)
Course → Lessons (One-to-Many)
Student → Performance Reports
Step 4: API Contract First
Define endpoints BEFORE implementation
Use DTO validation (class-validator in NestJS)
Step 5: Build in Layers
Database schema
Backend module
API endpoints
Frontend UI
Integration
5. Core Modules (Implementation Priorities)
5.1 Public Platform
Landing Page
Hero slider (auto + manual control)
CTA:
Admissions
Programs
Portal
Admissions Flow
Multi-step form:
Personal Info
Academic History
Document Upload
Review & Submit
5.2 LMS (Learning System)
Course System
Course → Modules → Lessons
File types:
PDF
Video
Notes
Enrollment Logic
Validate prerequisites before access
5.3 Performance Reporting
GPA calculation engine
Attendance tracking (with %)
Teacher comments
5.4 Admin Dashboard
Metrics:
Active students
Revenue
System health
Real-time updates via Redis/pub-sub
5.5 Faculty Portal
Grade submission
Attendance marking
At-risk alerts
6. Data & Performance Rules
Use Redis for:
Session caching
Dashboard metrics
Avoid N+1 queries
Use pagination ALWAYS
Lazy-load heavy components
7. Accessibility & Compliance

You MUST:

Maintain high contrast ratios
Use semantic HTML
Ensure keyboard navigation
Support screen readers
8. Error Handling & Resilience

You MUST implement:

Custom:
404 page
Maintenance page
API error standard format
Graceful UI fallbacks
9. Code Quality Standards
Strict TypeScript (no any)
Modular NestJS structure
Reusable UI components
Centralized constants/config
10. What You Must NOT Do
❌ Skip research before coding
❌ Deviate from prototype UI
❌ Mix responsibilities in components/services
❌ Hardcode values
❌ Ignore scalability
11. Execution Mindset

You are not building pages.

You are building:

A scalable academic operating system
A data-driven institution platform
A long-term digital infrastructure
Final Instruction

If a feature feels “simple,” you have probably not analyzed it deeply enough.

Pause. Break it down. Research it. Then build it properly.