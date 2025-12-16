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
# 🔥 NEW FUNCTIONALITY – LOAN MANAGEMENT (ADDITIVE ONLY)

---

# MILESTONE F9 – Loan Data Model (Mock)

### TICKET F9.1 – Loan Mock Data Structure

**Description:**
Define loan data structure without affecting existing data.

**Loan Fields:**

* loanId
* memberId
* principalAmount
* monthlyInterestRate (%)
* monthlyInterestAmount
* monthlyRepaymentAmount
* remainingBalance
* status (active / fully_paid)
* createdAt

**Acceptance Criteria:**

* Loans exist independently of shares/contributions
* One member can have multiple loans

---

# MILESTONE F10 – Admin Loan Management

## TICKET F10.1 – Add Loan to Member (Admin)

**Description:**
Admin can manually add a loan to a member.

**Inputs:**

* Loan amount (principal)
* Monthly interest rate (%)

**Auto-Computed (read-only):**

* Monthly interest amount
* Monthly repayment amount

**Acceptance Criteria:**

* Admin cannot save without valid values
* Monthly repayment auto-calculates instantly
* Works on mobile form layout

---

## TICKET F10.2 – Loan Computation Logic (Frontend)

**Description:**
Centralized loan calculation logic.

**Formula Example:**

```
monthlyInterest = principal × (interestRate / 100)
monthlyRepayment = monthlyInterest + principalPortion (if applicable)
```

**Acceptance Criteria:**

* Logic reusable
* Values update live as admin types

---

## TICKET F10.3 – Admin Loan List per Member

**Description:**
Display loans inside member detail page.

**UI:**

* Loan cards (mobile)
* Table view (desktop)

**Display:**

* Principal
* Interest rate
* Monthly repayment
* Remaining balance
* Status

**Acceptance Criteria:**

* Clear, readable on mobile
* Loan status visible at a glance

---

# MILESTONE F11 – Loan Payments (Admin)

## TICKET F11.1 – Loan Payment Options

**Description:**
Admin can record loan payments.

**Payment Options (Dropdown):**

1. Interest only
2. Partial payment (greater than interest)
3. Full monthly repayment
4. Full loan payoff

**Acceptance Criteria:**

* Admin selects payment type
* Amount auto-filled where applicable
* Manual amount allowed for partial

---

## TICKET F11.2 – Loan Balance Update Logic

**Description:**
Update remaining loan balance based on payment type.

**Rules:**

* Interest-only → balance unchanged
* Partial → reduces principal
* Full monthly → reduces principal as defined
* Full payoff → balance becomes 0, status = fully_paid

**Acceptance Criteria:**

* Balance updates correctly
* Cannot overpay beyond remaining balance

---

## TICKET F11.3 – Loan Payment History (Mock)

**Description:**
Track payment history per loan.

**Fields:**

* paymentId
* loanId
* amount
* paymentType
* date

**Acceptance Criteria:**

* History displayed under loan details
* Sorted by most recent

---

# MILESTONE F12 – Member Loan View

## TICKET F12.1 – Member Loan Summary

**Description:**
Members can view their loans (read-only).

**Display:**

* Loan amount
* Interest rate
* Monthly repayment
* Remaining balance
* Status

**Acceptance Criteria:**

* No edit actions visible
* Mobile-friendly card layout

---

## TICKET F12.2 – Member Loan Payment History

**Description:**
Members can view loan payment history.

**Acceptance Criteria:**

* Read-only
* Clear payment breakdown

---

# MILESTONE F13 – Dashboard Enhancements (Loans)

## TICKET F13.1 – Admin Dashboard Loan Widgets

**Description:**
Add loan-related summary cards.

**Widgets:**

* Total active loans
* Total outstanding balance
* Total interest due this month

**Acceptance Criteria:**

* Responsive cards
* Data derived from mock services

---

## TICKET F13.2 – Member Dashboard Loan Widget

**Description:**
Show loan summary on member dashboard.

**Acceptance Criteria:**

* Shown only if member has loan
* Hidden otherwise

---

# MILESTONE F14 – Mock Services Extension (Loans)

## TICKET F14.1 – Loan Mock APIs

**Description:**
Mock backend behavior for loans.

**Functions:**

* addLoan(memberId)
* getLoansByMember()
* recordLoanPayment()
* getLoanHistory()

**Acceptance Criteria:**

* Async behavior simulated
* Easy backend replacement later

---

# FINAL FRONTEND DELIVERABLES (UPDATED)

✅ Login
✅ Admin & Member dashboards
✅ Member management
✅ Shares & contributions
✅ **Loan creation & repayment (admin-only)**
✅ **Loan viewing (member-only)**
✅ Fully mobile responsive
✅ Mock data architecture ready for backend

---

# MILESTONE F15 – UI/UX Enhancements

## TICKET F15.1 – Bold DataGrid Headers

**Description:**
Make all table headers bold for better visual distinction.

**Implementation:**

* Added global CSS styling for MUI DataGrid components
* All column headers now display with font-weight: 700
* Background color added to headers (#f5f5f5)

**Acceptance Criteria:**

* All DataGrid tables have bold headers
* Consistent across all pages (AdminLoans, MembersList, ContributionsList, etc.)

---

## TICKET F15.2 – AdminLoans Search Functionality

**Description:**
Add search bar to filter loans by member name.

**Features:**

* Search input field with search icon
* Real-time filtering as user types
* Filters both mobile cards and desktop DataGrid
* Case-insensitive search

**Acceptance Criteria:**

* Search box appears at top of AdminLoans page
* Filters update instantly
* Works on both mobile and desktop views

---

## TICKET F15.3 – Payment Proof Upload (Admin Only)

**Description:**
Add file upload capability for payment proof in loan payment dialog.

**Implementation:**

* File upload button in LoanPaymentDialog
* Only visible to admin users (hidden from members)
* Accepts images and PDF files
* Shows selected filename
* Optional field

**Type Updates:**

* Added `proofUrl?: string` to LoanPayment interface
* Added `proofUrl?: string` to Contribution interface

**Acceptance Criteria:**

* Upload button appears only for admin role
* File selection works
* Ready for backend integration

---

## TICKET F15.4 – Overdue Loans Alert (Admin Dashboard)

**Description:**
Display alert widget showing overdue loans on admin dashboard.

**Features:**

* Warning alert with list of overdue members
* Overdue = no payment in last 30 days
* Member name is clickable link to profile
* Shows outstanding balance
* Chip showing "Overdue" status

**Type Updates:**

* Added `lastPaymentDate?: string` to Loan interface

**Acceptance Criteria:**

* Alert appears when overdue loans exist
* Links navigate to member detail page
* Hidden when no overdue loans

---

## TICKET F15.5 – Empty State for Payment History

**Description:**
Show friendly empty state message when loan has no payments yet.

**Implementation:**

* Added empty state check in MemberLoans accordion
* Message: "No payments made yet for this loan"
* Shows for both mobile cards and desktop DataGrid
* Added custom `localeText` prop to DataGrid

**Acceptance Criteria:**

* Empty state appears when paymentHistory array is empty
* Works on both mobile and desktop
* Clear and user-friendly message

---

## TICKET F15.6 – Loan Payment Reminders (Member Dashboard)

**Description:**
Add alert widgets to member dashboard showing upcoming or overdue loan payments.

**Features:**

* Two alert types:
  * **Error (Red)**: Overdue (30+ days since last payment)
  * **Warning (Orange)**: Due soon (25-30 days since last payment)
* Shows monthly repayment amount
* Shows outstanding balance
* Shows days since last payment

**Logic:**

* Calculates days since lastPaymentDate or createdAt
* Only shows for active loans
* Hidden when all loans are up-to-date

**Acceptance Criteria:**

* Alerts appear at top of dashboard
* Color-coded by urgency
* Clear action message for member

---

# ENHANCEMENT SUMMARY

## New Features Added:

1. **Bold Table Headers** - Better visual hierarchy in all data tables
2. **Loan Search** - Quick filtering in admin loans page
3. **Payment Proof Upload** - Admin can attach proof to loan payments (admin-only)
4. **Overdue Loans Widget** - Admin dashboard shows loans requiring attention
5. **Empty States** - Friendly messages when no data exists
6. **Payment Reminders** - Member dashboard shows loan payment status

## Technical Improvements:

* Enhanced type safety with proof fields
* Better UX with contextual alerts
* Improved data filtering and search
* Role-based feature visibility (admin vs member)
* Mobile-responsive implementations for all new features

---
