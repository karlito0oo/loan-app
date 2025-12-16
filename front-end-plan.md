Perfect 👍
I’ll **re-scope the plan specifically for a frontend-first approach**, optimized for a **coding agent**, using **mock data**, **MUI**, and with **100% mobile responsiveness as a non-negotiable requirement**.

Below is a **Frontend-Only Task/Ticket Plan (Phase 1)** that you can hand directly to your agent.

---

# FRONTEND PHASE – React + Vite + TypeScript + MUI

## Global Frontend Constraints (MUST FOLLOW)

* **Mobile-first design**
* Fully responsive from **320px → desktop**
* Use **MUI components only** (custom styling via `sx`)
* No backend calls (use mock data + services)
* Auth is **mocked** (local state / localStorage)
* Clean separation: `pages`, `components`, `services`, `mocks`

---

## MILESTONE F1 – Frontend Setup & UI Foundation

### TICKET F1.1 – Initialize Frontend Project

**Description:**
Create frontend app with required libraries.

**Tasks:**

* Create Vite + React + TypeScript project
* Install dependencies:

  * `@mui/material`
  * `@mui/icons-material`
  * `@mui/x-data-grid`
  * `react-router-dom`
* Setup folder structure
* Configure MUI theme provider

**Acceptance Criteria:**

* App runs successfully
* MUI theme is applied globally

---

### TICKET F1.2 – Responsive Layout System

**Description:**
Create layout that works on mobile, tablet, and desktop.

**Tasks:**

* Create `AppLayout`
* Mobile:

  * Top AppBar
  * Hamburger menu → Drawer
* Desktop:

  * Sidebar navigation
  * Fixed header
* Role-based menu items (admin vs member)

**Acceptance Criteria:**

* Layout adapts correctly at all breakpoints
* Navigation works on mobile with one hand

---

## MILESTONE F2 – Authentication (Mocked)

### TICKET F2.1 – Login Page (Mobile-First)

**Description:**
Create responsive login screen.

**Tasks:**

* Email + Password fields
* Login button
* Error state handling
* Mock authentication logic

**Mock Logic Example:**

```ts
admin@test.com → admin
member@test.com → member
```

**Acceptance Criteria:**

* Login works on mobile
* User role stored in localStorage
* Redirects based on role

---

### TICKET F2.2 – Auth Guard & Routing

**Description:**
Protect routes based on role.

**Tasks:**

* Create `ProtectedRoute`
* Redirect unauthenticated users to `/login`
* Prevent members from accessing admin pages

**Acceptance Criteria:**

* Unauthorized access is blocked
* Role-based routing works correctly

---

## MILESTONE F3 – Admin Dashboard (Mock Data)

### TICKET F3.1 – Admin Dashboard Overview

**Description:**
Create admin summary dashboard.

**Widgets:**

* Total members
* Total shares
* Current share value
* Current month total contributions

**Acceptance Criteria:**

* Dashboard looks clean on mobile
* Cards stack vertically on small screens

---

### TICKET F3.2 – Admin Members List

**Description:**
List members using mock data.

**Tasks:**

* MUI DataGrid (desktop)
* MUI Card list (mobile)
* Search/filter
* View member detail action

**Acceptance Criteria:**

* DataGrid auto-switches to cards on mobile
* Smooth scrolling & touch-friendly UI

---

### TICKET F3.3 – Admin Member Detail Page

**Description:**
View and edit member information.

**Sections:**

* Member profile info
* Shares allocation
* Monthly contribution summary

**Acceptance Criteria:**

* Fully responsive
* Editable fields update mock state

---

## MILESTONE F4 – Share Value Settings (Admin)

### TICKET F4.1 – Share Value Settings Page

**Description:**
Admin can view/update share value.

**Tasks:**

* Display current share value
* Input for new value
* Save action (mocked)

**Acceptance Criteria:**

* Input validation
* Updates reflect immediately in dashboard

---

## MILESTONE F5 – Monthly Contributions (Admin)

### TICKET F5.1 – Admin Contributions List

**Description:**
Monthly contributions table.

**Tasks:**

* Filter by month
* Status badge (Paid / Unpaid)
* Mobile card layout

**Acceptance Criteria:**

* Readable on mobile
* Status is visually clear

---

### TICKET F5.2 – Update Contribution Status

**Description:**
Admin can mark contribution as paid.

**Tasks:**

* Toggle status
* Update payment date
* Reflect in UI immediately

**Acceptance Criteria:**

* State updates without page reload
* Works on mobile touch

---

## MILESTONE F6 – Member Dashboard

### TICKET F6.1 – Member Dashboard Overview

**Description:**
Member landing page.

**Display:**

* Total shares
* Current share value
* Monthly contribution amount
* Payment status

**Acceptance Criteria:**

* Simple and readable on small screens
* No edit controls

---

### TICKET F6.2 – Member Contribution History

**Description:**
View contribution history.

**Tasks:**

* List view (mobile)
* Table view (desktop)

**Acceptance Criteria:**

* Member sees only their data
* Smooth mobile scrolling

---

## MILESTONE F7 – Mock Data & Services

### TICKET F7.1 – Mock Data Layer

**Description:**
Centralized mock data.

**Files:**

```
/mocks/users.ts
/mocks/members.ts
/mocks/contributions.ts
```

**Acceptance Criteria:**

* All pages consume mock services
* No hardcoded data inside components

---

### TICKET F7.2 – Mock API Services

**Description:**
Simulate backend behavior.

**Tasks:**

* Create service functions
* Simulate loading delays
* Handle errors

**Acceptance Criteria:**

* Easy to swap with real API later
* No UI changes needed when backend is ready

---

## MILESTONE F8 – Mobile UX & Polish (CRITICAL)

### TICKET F8.1 – Mobile UX Review

**Description:**
Ensure 100% mobile usability.

**Checklist:**

* No horizontal scroll
* Touch-friendly buttons
* Readable font sizes
* Bottom spacing for thumb reach

**Acceptance Criteria:**

* Fully usable on 320px width
* Passes mobile usability review

---

### TICKET F8.2 – Loading & Empty States

**Description:**
Improve perceived performance.

**Tasks:**

* Skeleton loaders
* Empty state messaging
* Error snackbars

**Acceptance Criteria:**

* No blank screens
* Clear user feedback

---

## FRONTEND DELIVERABLES (END OF PHASE)

✅ Login
✅ Role-based dashboards
✅ Admin & member flows
✅ Fully responsive MUI UI
✅ Mock data ready to replace with backend

---

### Next Step (When You’re Ready)

After frontend completion, we will:

1. Replace mock services with real APIs
2. Build backend **to exactly match frontend contracts**
3. Keep UI unchanged

If you want, next I can:

* Generate **exact folder structure**
* Create **MUI theme (mobile-first)**
* Produce **mock data examples**
* Write **agent prompts per ticket**

Just tell me what to do next 🚀
