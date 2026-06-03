# Ignite Backend

Backend API for **Ignite – AI-Powered Placement Readiness Platform**.

## Overview

Ignite is a placement readiness platform that helps students improve their profiles, analyze skill gaps, track job applications, and connect with recruiters.

This repository contains the backend built using:

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Role-Based Access Control (RBAC)

### Student Module

* Create Student Profile
* Update Profile
* View Profile

### Readiness Score

* Placement Readiness Score Generation
* Strengths & Weaknesses Analysis
* Recommendations

### Skill Gap Analysis

* Target Role Selection
* Missing Skills Detection
* Personalized Recommendations

### Job Management

* Recruiters Create Jobs
* Update Jobs
* Delete Jobs
* View Job Listings

### Application Management

* Apply for Jobs
* Track Application Status
* Recruiter Application Review

## User Roles

* Student
* Recruiter
* PlacementOfficer
* FacultyMentor
* Admin

## Project Structure

```text
backend/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
├── .env
├── app.js
├── server.js
```

## Installation

```bash
git clone <repository-url>
cd backend

npm install
```

## Environment Variables

Create a `.env` file:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/ignite_db

JWT_SECRET=your_secret_key
```

## Run Project

```bash
npm start
```

or

```bash
node server.js
```

## API Base URL

```text
http://localhost:5000/api
```

## Current Status

Backend MVP Completed ✅

Implemented:

* Authentication
* Student Profiles
* Readiness Score
* Skill Gap Analysis
* Job Management
* Application Tracking

Frontend development is currently in progress.
