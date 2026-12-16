# MERN JWT Auth

Full-stack MERN authentication app with registration, login, bcrypt password hashing and JWT tokens.

## Project Overview

**MERN JWT Auth** is a sign-up and sign-in system: users register with a name, email and password, log in, and receive a JWT that the client stores for later API calls. The UI is a single animated card that slides between the login and registration forms.

This project was designed and developed end-to-end, including the React UI, the Express REST API, the MongoDB user model and the JWT authentication flow.

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS v4
- React Hot Toast, SweetAlert2
- React Icons

### Backend
- Node.js
- Express 5
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt

## How It Works

1. A user registers with name, email and password; the API rejects duplicate emails and hashes the password with bcrypt.
2. On login, the API compares the password hash and returns the user profile with a JWT (7-day expiry).
3. The client saves the token in `localStorage` and shows a success toast or dialog.

## Platform Features

### Authentication
- Register and login endpoints with clear error messages
- Passwords hashed with bcrypt (10 salt rounds) in a Mongoose `pre("save")` hook
- JWT signed with `JWT_SECRET`, valid for 7 days
- `protect` middleware that verifies `Authorization: Bearer <token>`, ready for private routes

### Interface
- Sliding login / registration panels with a 1.2 s transition
- Responsive layout from mobile to desktop
- Toast messages for login, dialog for successful registration
- Social login buttons and "Forgot password?" link (UI only)

## Main Pages

### App
- `/` — Login / registration card

### API
- `POST /api/auth/register` — Create an account
- `POST /api/auth/login` — Sign in and receive a JWT

## Quick Start

Requires **Node.js 20+** and a MongoDB database.

```powershell
# Backend
cd server
npm install
# create .env with: PORT=3001, MONGO_URI=<your MongoDB URI>, JWT_SECRET=<long random string>
npm start                # http://localhost:3001

# Frontend
cd ../client
npm install
npm run dev              # http://localhost:5173
```

## Author

**Nijat Allahverdiyev** — Full Stack Developer
