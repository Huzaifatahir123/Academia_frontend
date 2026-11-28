# School Management System — Frontend

A lightweight, resource-efficient, and production-grade web interface designed for small schools and academies. Built with Next.js (App Router), TypeScript, Tailwind CSS, and shadcn/ui using a feature-sliced architecture.

## Overview

Many educational institutions in smaller cities and rural areas rely on manual paper logs and disconnected spreadsheets because existing ERP software is either too expensive or overly complex. This project digitizes core school operations—admissions, enrollments, attendance, marks, results, and promotions—prioritizing simplicity, strict data integrity, and ultra-low operating overhead.

## System Roles & Capabilities

Access is strictly controlled via Admin-provisioned accounts and email verification (no public registration):

* **Administrator:** Manages users, students, teachers, academic years, classes, sections, subject offerings, teacher assignments, student transfers, result finalization/unfinalization, end-of-year promotions, and system audit logs.
* **Teacher:**
  * *Section Teacher:* Views assigned section rosters and records/submits daily attendance (locked upon submission).
  * *Subject Teacher:* Creates custom assessment/marks fields and enters student marks prior to result finalization.
* **Student:** Views personal profile, daily attendance history/percentage, in-progress component marks, and finalized official report cards.

## Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** TypeScript (Strict mode)
* **Styling & UI:** Tailwind CSS + shadcn/ui
* **Forms & Validation:** React Hook Form + Zod
* **Authentication:** Server-side sessions via `HttpOnly` secure cookies

## Project Structure

The codebase follows a **Feature-Sliced Design** pattern. Routing files in `app/` are kept thin, while domain logic, API calls, Zod schemas, and feature-specific components are colocated inside `features/`:


school-management-frontend/
├── app/
│   ├── (auth)/             # Unauthenticated auth flows (login, verify-email, password reset)
│   ├── (dashboard)/        # Protected application shell and role-based modules
│   ├── layout.tsx          # Root layout and global providers
│   └── globals.css         # Global styles and Tailwind directives
├── features/               # Domain modules (components, schemas, api.ts, types.ts)
│   ├── auth/
│   ├── dashboard/
│   ├── users/
│   ├── students/
│   ├── teachers/
│   ├── academic-years/
│   ├── classes/
│   ├── subjects/
│   ├── attendance/
│   ├── marks/
│   ├── results/
│   └── notifications/
├── components/
│   ├── ui/                 # Reusable shadcn/ui primitives
│   ├── layout/             # App sidebar, header, and page containers
│   └── shared/             # Cross-feature components (page headings, confirm dialogs, tables)
├── hooks/                  # Shared custom React hooks
├── lib/
│   ├── api/                # Centralized fetch/API client and standardized error handling
│   ├── utils.ts            # Classname helpers and formatting utilities
│   └── constants.ts        # App-wide constants and route definitions
└── types/                  # Global cross-feature TypeScript interfaces (Pagination, API responses)

## Getting Started

### Prerequisites

* **Node.js:** v20.x or higher
* **Package Manager:** npm, pnpm, or yarn
* **Backend API:** Running instance of the School Management System API (`/api/v1`)

### Installation

1. **Clone the repository:**
   bash
   git clone <repository-url>
   cd school-management-frontend


2. **Install dependencies:**
   bash
   npm install
   

3. **Configure environment variables:**
   Create a `.env.local` file in the root directory:
   env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api/v1
   NEXT_PUBLIC_APP_URL=http://localhost:3001
   

4. **Start the development server:**
   bash
   npm run dev
   Open `http://localhost:3001` (or your configured port) in your browser.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Next.js development server with hot reloading. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Runs the compiled production build. |
| `npm run lint` | Runs ESLint to catch code quality and formatting issues. |
| `npx tsc --noEmit` | Runs the TypeScript compiler to verify static types across the project. |

## Architectural Conventions

1. **Feature Isolation:** Do not import internal components from one feature directly into another. If a component is needed by multiple features, move it to `components/shared/`.
2. **Centralized API Client:** All network requests must go through `lib/api/client.ts` to ensure `credentials: 'include'` (for session cookies) and standardized `{ data, pagination }` / `{ error }` parsing are handled uniformly.
3. **Server-Side Pagination & Filtering:** All list views (`users`, `students`, `teachers`, `audit-logs`) must pass `page`, `limit`, `search`, and filter query parameters to the backend rather than filtering full datasets on the client.
4. **Defense-in-Depth Authorization:** UI role checks hide unauthorized links/buttons for usability, but every route and API action relies on server-side session and role validation.

## Related Documentation

* **API Specification:** See `openapi.yaml` for full endpoint contracts, request/response schemas, and error codes.
* **Domain & Database Design:** See `Database ERP SMP.pdf` for the 23-entity domain model and relational constraints.
* **Functional Workflows:** See `School Management Project.pdf` for step-by-step business rules and edge cases.