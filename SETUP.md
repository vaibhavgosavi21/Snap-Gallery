# Photography Portfolio Platform

A full-stack photography portfolio platform built with React, Redux, Node.js, Express, and MongoDB.

## Features

- 🎨 Modern UI with Tailwind CSS and Framer Motion animations
- 🔐 Authentication system (Admin & Photographer roles)
- 📸 Photo upload and management
- ✅ Admin approval workflow
- 🔍 Search and filter functionality
- 📱 Fully responsive design

## Tech Stack

**Frontend:**
- React 19
- Redux Toolkit
- React Router
- Tailwind CSS
- Framer Motion
- Axios
- Lucide Icons

**Backend:**
- Node.js
- Express
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs

## Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

## Installation & Setup

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

### 3. Environment Configuration

The backend `.env` file is already configured with MongoDB connection. If needed, update:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

## Running the Application

### Option 1: Run Both Servers Separately (Recommended)

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
```
Backend will run on: http://localhost:5000

**Terminal 2 - Frontend Server:**
```bash
npm run dev
```
Frontend will run on: http://localhost:5173

### Option 2: Run Backend in Production Mode

```bash
cd server
npm start
```

## Demo Credentials

**Admin Account:**
- Email: admin@example.com
- Password: password123

**Photographer Account:**
- Email: john@example.com
- Password: password123

## Project Structure

```
photography-portfolio/
├── src/                    # Frontend source
│   ├── components/         # Reusable components
│   ├── pages/             # Page components
│   ├── redux/             # Redux store & slices
│   ├── services/          # API services
│   ├── layouts/           # Layout components
│   └── utils/             # Utility functions
├── server/                # Backend source
│   ├── config/            # Database config
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Auth middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   └── utils/             # Helper functions
└── public/                # Static assets
```

## Available Routes

**Public Routes:**
- `/` - Home page
- `/explore` - Browse photos
- `/login` - Login page
- `/register` - Registration page

**Photographer Routes:**
- `/dashboard` - Photographer dashboard
- `/dashboard/upload` - Upload photos
- `/dashboard/profile` - User profile

**Admin Routes:**
- `/admin` - Admin dashboard
- `/admin/photos` - Manage all photos

## API Endpoints

**Auth:**
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user

**Photos:**
- GET `/api/photos` - Get all photos
- POST `/api/photos` - Upload photo (protected)
- PUT `/api/photos/:id/status` - Update photo status (admin)
- DELETE `/api/photos/:id` - Delete photo (protected)

## Build for Production

```bash
npm run build
```

## Troubleshooting

**MongoDB Connection Issues:**
- Verify MongoDB URI in `server/.env`
- Check network access in MongoDB Atlas
- Ensure IP whitelist is configured

**Port Already in Use:**
- Change PORT in `server/.env`
- Update API_URL in `src/services/api.js`

**CORS Errors:**
- Backend CORS is configured for all origins
- Check if backend server is running

## License

MIT
