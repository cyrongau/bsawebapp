# **Mobile Expansion Engineering Protocol**

## **Best Academy Digital Platform (React Native Strategy)**

---

## **1. Objective**

This document defines the **strict implementation strategy** for extending the Best Academy platform from a web-based system into **fully functional native mobile applications** for:

* Students
* Parents

The goal is to:

* Maintain **one unified backend system**
* Avoid duplication of logic and infrastructure
* Deliver **native mobile experiences**
* Leverage device-specific capabilities (camera, notifications, real-time communication)

---

## **2. Core Strategy (Non-Negotiable)**

You are NOT building a separate system.

You are extending an existing ecosystem into multiple clients.

### Therefore:

* ✅ ONE backend (NestJS)
* ✅ ONE database (PostgreSQL)
* ✅ ONE authentication system (JWT)
* ✅ MULTIPLE frontends:

  * Web (Next.js)
  * Mobile (React Native)

---

## **3. Mobile Technology Stack (Mandatory)**

### **Frontend (Mobile App)**

* Framework: **React Native (Expo)**
* Navigation: **React Navigation**
* State Management: **Zustand**
* Data Fetching: **React Query**
* Storage:

  * SecureStore (tokens)
  * AsyncStorage (non-sensitive cache)

---

### **Backend Integration**

* API: Existing **NestJS REST API**
* Authentication: **JWT (shared with web)**
* Realtime: **WebSockets (NestJS Gateway)**
* Cache Layer: **Redis**

---

### **Mobile Device Capabilities**

You MUST utilize:

* Camera (assignments, uploads)
* Push Notifications (FCM)
* File Uploads
* Offline Caching

---

## **4. System Integration Architecture**

### **Unified Flow**

```
Mobile App → NestJS API → PostgreSQL
                      → Redis (cache)
```

### Rules:

* Mobile MUST consume existing APIs
* DO NOT create mobile-specific backend unless absolutely necessary
* Maintain consistent API contracts

---

## **5. Shared Engineering Layers (Critical Optimization)**

To avoid duplication, you MUST implement shared packages:

---

### **5.1 Shared API Client**

**Location:**

```
/packages/api-client
```

**Contains:**

* Axios instance
* Request interceptors
* Token injection logic
* Error handling
* API methods (auth, courses, reports, etc.)

**Used by:**

* Web app
* Mobile app

---

### **5.2 Shared Types**

**Location:**

```
/packages/types
```

**Contains:**

* User models
* Course structures
* Performance data
* Attendance schemas

**Purpose:**

* Enforce type consistency across platforms
* Prevent data mismatches

---

### **5.3 Shared Utilities**

**Location:**

```
/packages/utils
```

Includes:

* Validators
* Formatters
* Helpers

---

## **6. UI Philosophy (Strict Separation Rule)**

### **Golden Rule:**

You are NOT allowed to reuse web UI components in mobile.

---

### **6.1 What MUST Be Shared**

* Color system (Navy + Gold)
* Typography hierarchy (Inter)
* Spacing system (4px grid)
* Design principles (clean, academic, structured)

---

### **6.2 What MUST NOT Be Shared**

* Layout structures
* Navigation components
* UI components (buttons, cards, forms)

---

### **6.3 Why**

* Web = dense, multi-column layouts
* Mobile = simplified, single-flow navigation

Trying to reuse UI will:

* Break UX
* Create technical complexity
* Slow development

---

## **7. Mobile UX Rules (Non-Negotiable)**

You MUST adapt designs:

### Replace:

* Tables → Cards
* Multi-column layouts → Vertical stacking
* Hover interactions → Tap interactions

---

### Navigation Pattern:

* Bottom Tab Navigation (primary)
* Stack Navigation (deep screens)

---

### Interaction Guidelines:

* Large touch targets
* Minimal input friction
* Progressive disclosure of data

---

## **8. Updated Monorepo Structure**

```bash
/apps
│
├── web                 # Next.js frontend
├── api                 # NestJS backend
├── mobile              # React Native (Expo)
│
/packages
│
├── api-client          # Shared API logic
├── types               # Shared TypeScript types
├── utils               # Shared utilities
├── config              # Shared configs
```

---

## **9. Mobile App Structure (React Native)**

```bash
/apps/mobile
│
├── /app
│   ├── navigation
│   ├── screens
│   └── layouts
│
├── /components
│   ├── ui
│   └── shared
│
├── /features
│   ├── auth
│   ├── courses
│   ├── dashboard
│   ├── performance
│   └── notifications
│
├── /store
├── /hooks
├── /services
├── /constants
└── /assets
```

---

## **10. Environment Setup Rules**

### **10.1 Environment Variables**

Each app MUST have its own `.env`:

* `/apps/web/.env`
* `/apps/mobile/.env`
* `/apps/api/.env`

---

### **10.2 API Base URL Handling**

* Web: uses environment-based API URL
* Mobile: uses environment-based API URL (local vs production)

---

### **10.3 Development Modes**

* Local development (Docker optional)
* Mobile connects to:

  * Local API (via IP)
  * OR staging API

---

## **11. Authentication Flow (Unified)**

### Flow:

1. User logs in (mobile/web)
2. Backend returns:

   * Access token
   * Refresh token

---

### Storage:

* Web: cookies/localStorage
* Mobile: SecureStore

---

### Rules:

* Refresh token rotation MUST be implemented
* Token expiry MUST be handled gracefully

---

## **12. Real-Time & Notifications**

### **12.1 WebSockets**

Used for:

* Chat
* Live updates
* Alerts

---

### **12.2 Push Notifications**

Use:

* Firebase Cloud Messaging (FCM)

Triggers:

* Grades published
* Attendance alerts
* Announcements

---

## **13. Performance Rules**

* Use caching (React Query + Redis)
* Lazy load heavy screens
* Optimize images/media
* Avoid unnecessary re-renders

---

## **14. What You Must NOT Do**

* ❌ Build a separate backend for mobile
* ❌ Duplicate business logic
* ❌ Share UI components between web and mobile
* ❌ Ignore mobile UX differences
* ❌ Hardcode API endpoints

---

## **15. Execution Plan (Step-by-Step)**

### Phase 1:

* Setup mobile app (Expo)
* Integrate API client
* Implement authentication

---

### Phase 2:

* Student dashboard
* Course access
* Performance view

---

### Phase 3:

* Notifications
* Real-time features (chat)

---

### Phase 4:

* Parent-specific features
* Offline capabilities (optional)

---

## **16. Final Instruction**

This expansion is about **leverage, not duplication**.

Every decision must answer:

> “Does this reduce repeated work across platforms?”

If the answer is no, rethink the implementation.

---

## **Bottom Line**

You are building:

* One backend
* One data system
* Multiple optimized user interfaces

Done right, mobile becomes an extension—not a burden.
