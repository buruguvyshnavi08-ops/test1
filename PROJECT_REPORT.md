# ONLINE JOB PORTAL - B.Tech Mini Project Report

## Title
Online Job Portal using MERN Stack

## Abstract
The Online Job Portal is a web-based application that connects job seekers and employers. Job seekers can create accounts, browse vacancies, search by job title or location, submit applications and monitor application status. Employers can create accounts, publish job openings, review applicants and update application decisions. The frontend is developed using React.js, the backend uses Node.js and Express.js, and MongoDB stores user, job and application records. The system aims to make recruitment more accessible, organized and efficient.

## 1. Introduction
Traditional job searching and recruitment can involve manual processes, scattered vacancy information and difficulty tracking applications. This project provides one web platform for candidates and employers to manage the basic recruitment workflow.

## 2. Problem Statement
Job seekers may find it difficult to locate relevant vacancies and follow up on submitted applications. Small employers may also need a simple way to publish openings and review candidates. The proposed portal centralizes these activities.

## 3. Objectives
- Provide secure account registration and login.
- Allow employers to publish and manage job vacancies.
- Allow candidates to search and apply for jobs.
- Prevent duplicate applications to the same job.
- Allow employers to review applications and update status.
- Store information in a structured database.

## 4. Scope
The prototype supports two primary roles: job seeker and employer. It includes authentication, job listing, keyword/location search, applications and status updates. An administrator dashboard, resume file upload, email notifications and advanced recommendations can be added in future versions.

## 5. Technologies Used
- React.js: component-based user interface.
- Node.js: JavaScript runtime for the server.
- Express.js: REST API framework.
- MongoDB: document database.
- Mongoose: MongoDB object modeling.
- JWT: session authentication token.
- bcryptjs: password hashing.
- Axios: frontend HTTP requests.
- Postman: API testing.
- Visual Studio Code: development environment.

## 6. System Architecture
Browser / React UI -> HTTP REST API -> Express routes and controllers -> Mongoose models -> MongoDB. Protected API routes use JWT authentication and role authorization.

## 7. Database Design
### Users
Fields: _id, name, email, password (hashed), role, skills, company, createdAt, updatedAt.
### Jobs
Fields: _id, title, company, location, description, salary, skills, employer (reference to Users), createdAt, updatedAt.
### Applications
Fields: _id, job (reference to Jobs), applicant (reference to Users), resume, status, createdAt, updatedAt. A compound unique index on job and applicant prevents duplicate applications.

## 8. Modules
1. Authentication: registration, login and logout.
2. Job Seeker: browse vacancies, apply and track status.
3. Employer: publish jobs and view applications.
4. Job Search: keyword and location filters.
5. Application Management: pending, accepted and rejected states.

## 9. Testing
Test registration with valid and invalid data, duplicate email, correct/incorrect login, public job listing, employer-only job creation, job seeker application, duplicate application rejection, employer application review and status update. Record expected and actual results in the test table provided in the documentation guide.

## 10. Limitations
The current prototype uses a text/link field for resume details rather than file upload. It does not include email notifications, advanced admin screens, pagination or production deployment hardening.

## 11. Future Enhancements
- Resume upload with secure file storage.
- Email notifications for application status changes.
- Admin dashboard and moderation.
- Advanced filters, pagination and saved jobs.
- Employer verification and profile pages.
- Cloud deployment and analytics.

## 12. Conclusion
The Online Job Portal demonstrates how a MERN stack application can support the essential recruitment workflow. It provides role-based access, job publishing, searching, applying and application tracking. The project can be extended with additional features for a production-ready platform.
