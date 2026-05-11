# Student Placement Portal

Production-style final year project using:

- React + Tailwind CSS
- Node.js + Express.js
- MySQL
- JWT authentication
- Role-based access control

## Monorepo Structure

- `frontend` - React client
- `backend` - Express API
- `database` - MySQL schema and seed scripts

## MVP Modules

- Authentication
- Student profile management
- Company onboarding
- Job posting
- Job applications
- Admin dashboard

## Local Setup

1. Create MySQL database named `student_placement_portal`
2. Run SQL from `database/schema.sql`
3. Add `.env` file in `backend`
4. Install dependencies:
   - `cd frontend && npm install`
   - `cd backend && npm install`
5. Run:
   - `npm run dev:frontend`
   - `npm run dev:backend`
