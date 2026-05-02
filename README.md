# HireFlowFinder

A full-stack job board built with React, Node.js, and MongoDB.

## Features

- Employer and candidate authentication
- Job listings, job detail pages, and featured jobs
- Employer dashboard for posting and managing jobs
- Candidate dashboard for profile management and applications
- Resume upload and application submission
- Search jobs by title or location
- Email notifications for successful applications
- Mobile responsive layout

## Setup

1. Copy environment variables:
   - `backend/.env.example` to `backend/.env`
2. Install dependencies:
   - `npm install`
3. Start development servers:
   - `npm run dev`

## Backend

- `backend/server.js` starts the API server on port `5000`
- `backend/routes` contains auth, jobs, and applications endpoints

## Frontend

- `client` is a Vite + React app
- `client/src` contains pages and components

## Notes

This project uses MongoDB. Set `MONGO_URI` in `backend/.env` before running.
