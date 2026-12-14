# CareerConnect - Online Job Portal (MERN)

Beginner-friendly B.Tech CSE mini project starter. Includes job seeker/employer registration, login, job listing/search, employer job posting, applying to jobs, application tracking and employer application decisions.

## Requirements
- Node.js 18 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- VS Code

## 1. Start backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET`.
```bash
npm run dev
```
Backend: http://localhost:5000
Health check: http://localhost:5000/api/health

## 2. Start frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

## Demo flow
1. Register as Employer and post a job.
2. Register a second account as Job Seeker.
3. Browse jobs and apply.
4. Log in as Employer and open Applicants to accept/reject.
5. Log in as Job Seeker and open My Applications to see status.

## API endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/jobs` | Public; supports `?search=&location=` |
| GET | `/api/jobs/mine` | Employer/Admin |
| POST | `/api/jobs` | Employer/Admin |
| DELETE | `/api/jobs/:id` | Job owner/Admin |
| POST | `/api/applications/:jobId` | Job Seeker |
| GET | `/api/applications/mine` | Job Seeker |
| GET | `/api/applications/received` | Employer/Admin |
| PATCH | `/api/applications/:id` | Owning Employer/Admin |

## Important project notes
- Passwords are hashed with bcryptjs; JWT tokens expire after seven days.
- Admin role is defined in the schema but admin account provisioning and admin screens are intentionally left as an extension. Do not allow public registration to choose the admin role.
- Resume upload is represented by a text/link field in this beginner version. Add validated file storage only if required by your project guide.
- Before a real deployment, add rate limiting, stronger validation, HTTPS, secure token storage, logging, pagination and production CORS settings.
