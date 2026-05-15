# Employee Management Mini Project

A full-stack web application built using the MERN stack (MongoDB, Express, React, Node.js) for managing employees.

## Features
- **Frontend**: Built with React, Vite, React Router, Zustand for state management, and styled using TailwindCSS. Forms are handled using React Hook Form.
- **Backend**: Built with Node.js and Express.js, using Mongoose for MongoDB interactions. Environment variables are managed using `dotenv`.
- **Database**: MongoDB for storing employee records.
- **API**: Full CRUD (Create, Read, Update, Delete) operations for employee data.

## Project Structure
- `/frontend`: Contains the React application.
- `/backend`: Contains the Express.js server and API routes.

## Setup Instructions

### Prerequisites
- Node.js installed on your machine
- MongoDB instance (local or Atlas)

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory and add the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## API Testing
A `req.http` file is provided in the root directory for testing the API endpoints using REST Client or a similar tool.

## Technologies Used
- React (Vite)
- Tailwind CSS
- Zustand
- React Hook Form
- Axios
- Node.js
- Express.js
- MongoDB & Mongoose
