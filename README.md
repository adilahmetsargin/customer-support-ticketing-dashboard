# Customer Support Ticketing Dashboard

A production-quality frontend dashboard for a B2B customer support operations team. The app opens directly into the working console: KPIs, ticket queue, filters, ticket detail management, replies, internal notes, and a validated create-ticket flow.

## Features

- Dashboard overview with open tickets, urgent tickets, average response time, resolved tickets, trend chart, and recent activity.
- Searchable, filterable, sortable ticket queue with desktop table and mobile card layouts.
- Ticket detail panel with customer information, SLA risk badge, conversation thread, internal notes, and editable status, priority, and assignee fields.
- Create ticket modal powered by React Hook Form and Zod validation.
- Realistic support data, business language, local UI state updates, and localStorage persistence through Zustand.
- Loading, empty, error, toast, responsive, accessible label, and focus states.
- Vitest and React Testing Library coverage for filtering, validation, creation, ticket updates, notes, and replies.

## Tech Stack

- React, TypeScript, Vite
- Tailwind CSS
- Zustand
- React Hook Form, Zod
- Vitest, React Testing Library
- Lucide React icons

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Commands

```bash
npm run build
npm test
```

## Resume-Ready Bullets

- Built a responsive customer support ticketing dashboard with React, TypeScript, Vite, Tailwind CSS, and reusable component architecture.
- Implemented client-side ticket operations including search, multi-filtering, sorting, status/priority/assignee updates, replies, internal notes, localStorage persistence, and toast feedback.
- Added accessible form workflows with React Hook Form and Zod validation, including keyboard-friendly modal behavior and clear error states.
- Wrote meaningful Vitest and React Testing Library coverage for filtering logic, form validation, ticket creation, assignment updates, and conversation workflows.
