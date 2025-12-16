# Paluwagan - Loan Management System

A modern, mobile-first loan management system built with React, TypeScript, and Material-UI.

## Features

### Admin Portal
- Dashboard with key metrics
- Member management (CRUD operations)
- Monthly contribution tracking
- Share value settings
- Mobile and desktop responsive design

### Member Portal
- Personal dashboard
- View shares and monthly contributions
- Contribution history
- Payment status tracking

## Tech Stack

- **Frontend Framework:** React 19 with TypeScript
- **Build Tool:** Vite
- **UI Library:** Material-UI (MUI) v7
- **Routing:** React Router v7
- **State Management:** React Context API
- **Data Grid:** MUI X DataGrid

## Getting Started

### Prerequisites
- Node.js 24.x or higher
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd paluwagan-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Demo Accounts

### Admin Account
- Email: `admin@test.com`
- Password: any password

### Member Account
- Email: `member@test.com`
- Password: any password

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── AppLayout.tsx
│   └── ProtectedRoute.tsx
├── contexts/          # React Context providers
│   └── AuthContext.tsx
├── mocks/             # Mock data
│   ├── users.ts
│   ├── members.ts
│   ├── contributions.ts
│   └── shareValues.ts
├── pages/             # Page components
│   ├── admin/         # Admin pages
│   ├── member/        # Member pages
│   └── LoginPage.tsx
├── services/          # API service layer (mock)
│   ├── authService.ts
│   ├── memberService.ts
│   ├── contributionService.ts
│   └── shareValueService.ts
├── theme/             # MUI theme configuration
│   └── theme.ts
├── types/             # TypeScript type definitions
│   └── index.ts
├── App.tsx
├── main.tsx
└── routes.tsx
```

## Features in Detail

### Mobile-First Design
- 100% responsive from 320px to desktop
- Touch-friendly buttons (44px minimum height)
- Hamburger menu navigation on mobile
- Sidebar navigation on desktop
- Card-based views for mobile, DataGrid for desktop

### Authentication
- Mock authentication with role-based access control
- Protected routes based on user role
- Persistent login with localStorage
- Automatic redirection based on role

### Admin Features
- **Dashboard:** Overview of members, shares, and contributions
- **Members List:** Search, filter, add, edit, and view members
- **Contributions:** Track monthly payments with status updates
- **Settings:** Update share value with validation

### Member Features
- **Dashboard:** View personal shares and contribution status
- **History:** Complete payment history with filtering

## Mock Data

The application uses mock data stored in `src/mocks/` directory. All CRUD operations are simulated with:
- Realistic delay simulation (500ms)
- In-memory data storage
- Error handling

## Customization

### Theme
Edit `src/theme/theme.ts` to customize colors, typography, and component styles.

### Mock Data
Edit files in `src/mocks/` to add or modify sample data.

## Future Backend Integration

The service layer in `src/services/` is designed to be easily replaced with real API calls. Simply:
1. Replace mock service implementations with HTTP requests
2. Keep the same function signatures
3. No changes needed in components

## License

ISC
