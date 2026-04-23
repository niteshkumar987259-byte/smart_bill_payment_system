# Smart Bill Payment System

A modern, full-stack web application designed for smart bill management.

## Features
- **Modern UI**: Built with React, Tailwind CSS, and Lucide React.
- **Smart Dashboard**: Spending analytics using Recharts, recent bills overview, and quick shortcuts.
- **Authentication**: JWT-based login/signup with context API.
- **Backend API**: RESTful architecture using Node.js, Express, and MongoDB.

## Project Structure
- `backend/`: Express server, MongoDB models, controllers, and routes.
- `frontend/`: React components, pages, Tailwind setup, and contexts.

## Setup Instructions

### 1. Prerequisites
- Node.js (v16+)
- MongoDB Atlas cluster URL (or local MongoDB)

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file referencing `.env.example` configurations (set `MONGO_URI` and `JWT_SECRET`).
4. Start the development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite server:
   ```bash
   npm run dev
   ```

### 4. Usage
- Register a new account or test with mocked API calls (pre-configured to fallback safely).
- Create mock bills using Postman/cURL, and view/pay them on the dashboard.
