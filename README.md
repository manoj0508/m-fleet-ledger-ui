# m-fleet-ledger-ui

## Project Overview

`m-fleet-ledger-ui` is a React-based fleet ledger management dashboard built with Vite, Material UI, React Router, and Axios. The application provides a modern UI for managing users, vehicles, trips, and billing records. It is intended for use as the front-end for a fleet management system and includes CRUD workflows, data tables, detail pages, and form pages.

## Key Features

- Dashboard overview page
- User management: list, create, view, and edit users
- Vehicle management: list, create, view, and edit vehicles
- Trip management: list, create, view, and edit trips
- Billing management: list, create, and view bills
- Responsive layout with sidebar navigation and top header
- API integration through Axios with JSON response handling
- Toast notifications for API error feedback

## Project Structure

- `src/App.jsx` — application root, theme provider, toast container, routes
- `src/main.jsx` — app entry point (Vite bootstrap)
- `src/routes/AppRoutes.jsx` — client-side route definitions
- `src/layouts/MainLayout.jsx` — common layout shell with header and sidebar
- `src/components/` — shared UI components such as `Header`, `Sidebar`, `DataTable`, `Loader`, `ConfirmDialog`, `EmptyState`
- `src/pages/` — feature pages grouped by domain:
  - `Dashboard/`
  - `Users/`
  - `Vehicles/`
  - `Trips/`
  - `Bills/`
- `src/api/` — Axios client and API wrappers for backend access
- `src/utils/` — shared helpers and enums

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn available
- Backend API running and reachable at `http://localhost:8090` or updated to your backend base URL in `src/api/axiosClient.js`

### Install dependencies

```bash
cd m-fleet-ledger-UI
npm install
```

### Environment configuration

This project does not include a `.env` file by default. If your backend URL is different, update `src/api/axiosClient.js` `baseURL` value accordingly.

## Run the Project

### Start development server

```bash
npm run dev
```

Then open the local Vite server URL shown in the terminal, usually `http://localhost:5173`.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint code

```bash
npm run lint
```

## Application Pages

### Dashboard

- Route: `/`
- Summary landing page for application overview. Shows high-level status and navigation.

### Users

- Route: `/users`
- `UserList` — list all users
- `UserForm` (`/users/new`) — create a new user
- `UserDetail` (`/users/:id`) — view user details
- `UserForm` edit mode (`/users/:id/edit`) — update existing user

### Vehicles

- Route: `/vehicles`
- `VehicleList` — list all vehicles
- `VehicleForm` (`/vehicles/new`) — add a new vehicle
- `VehicleDetail` (`/vehicles/:id`) — view vehicle details
- `VehicleForm` edit mode (`/vehicles/:id/edit`) — update existing vehicle

### Trips

- Route: `/trips`
- `TripList` — list all trips
- `TripForm` (`/trips/new`) — create a new trip
- `TripDetail` (`/trips/:id`) — view trip details
- `TripForm` edit mode (`/trips/:id/edit`) — update existing trip

### Bills

- Route: `/bills`
- `BillList` — list all bills
- `BillForm` (`/bills/new`) — create a new billing record
- `BillDetail` (`/bills/:id`) — view bill details

## Backend API

The UI expects a backend API at `http://localhost:8090` by default. The Axios client is configured in `src/api/axiosClient.js`.

If the backend address changes, update the `baseURL` in `src/api/axiosClient.js`.

## Notes for Developers

- Routes are managed in `src/routes/AppRoutes.jsx`
- Layout is provided by `src/layouts/MainLayout.jsx`
- Form validation and submission are handled in each feature form component
- Toasts are displayed by `react-toastify`
- Material UI is used for responsive layout and controls

## Git Notes

- This README is part of the project repository and should be committed to Git so all developers can reference setup and page details.
- Keep the `README.md` updated as new pages, routes, or backend requirements are added.
