# Ignite – AI-Powered Placement Management System

## Overview

Ignite is a Placement Management System designed to streamline the placement process for students, recruiters, faculty mentors, and placement officers.

The platform provides a centralized system for managing student profiles, placement readiness analysis, skill gap identification, job postings, and job applications. It aims to simplify the placement workflow while helping students better prepare for career opportunities.

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Features

### Authentication & Authorization
- User Registration
- User Login
- JWT-based Authentication
- Role-Based Access Control (RBAC)

### Student Profile Management
- Create Student Profile
- Update Student Profile
- View Student Profile
- Skills and Project Tracking

### Placement Readiness Analysis
- Readiness Score Generation
- Strength Identification
- Weakness Identification
- Personalized Recommendations

### Skill Gap Analysis
- Role-Based Skill Analysis
- Missing Skill Detection
- Recommended Skill Suggestions
- Career-Oriented Guidance

### Job Management
- Recruiters can Create Jobs
- Update Jobs
- Delete Jobs
- View Job Listings

### Application Management
- Students can Apply for Jobs
- Recruiters can Review Applications
- Application Status Tracking
- Placement Workflow Management

## User Roles

### Student
- Manage Profile
- Generate Readiness Score
- Generate Skill Gap Analysis
- Apply for Jobs

### Recruiter
- Create Job Listings
- Manage Job Postings
- Review Applications
- Update Application Status

### Placement Officer
- Monitor Platform Activity
- View Jobs and Applications

### Faculty Mentor
- View Student Progress
- Access Placement Insights

### Admin
- Administrative Access
- System Management

## Project Structure

```text
backend/
├── config/
│   └── db.js
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
├── .env
├── app.js
├── server.js
├── package.json
```

## Installation

Clone the repository:

```bash
git clone https://github.com/VishalVaibhav22/ignite-ai-placement-management-system.git
```

Navigate to the backend folder:

```bash
cd ignite-ai-placement-management-system/backend
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file inside the backend directory:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/ignite_db

JWT_SECRET=your_secret_key
```

## Running the Project

Start the server:

```bash
node server.js
```

Or using nodemon:

```bash
npx nodemon server.js
```

## API Base URL

```text
http://localhost:5000/api
```

## Core Modules

### Auth Module
- Register User
- Login User
- Get Profile

### Student Profile Module
- Create Profile
- Update Profile
- View Profile

### Readiness Score Module
- Generate Readiness Score
- View Readiness Score

### Skill Gap Module
- Generate Skill Gap Analysis
- View Skill Gap Analysis

### Job Module
- Create Job
- View Jobs
- Update Job
- Delete Job

### Application Module
- Apply for Job
- View Applications
- Update Application Status

## Current Status

The backend implementation has been completed for the MVP scope.

Completed Modules:
- Authentication & Authorization
- Student Profile Management
- Readiness Score Analysis
- Skill Gap Analysis
- Job Management
- Application Management

The frontend and additional enhancements are planned for future development.

## Future Enhancements

- Dashboard Analytics
- Resume Parsing
- Interview Preparation Module
- Email Notifications
- AI-Based Job Recommendations
- Placement Reports and Insights
- Admin Management Dashboard

## Author

**Vishal Vaibhav**  
Roll Number: 102306018  
Thapar Institute of Engineering & Technology
