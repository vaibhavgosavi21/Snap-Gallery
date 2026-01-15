import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Pages (to be created)
import Home from './pages/Home';
import Explore from './pages/Explore';
import Login from './pages/Login';
import PhotographerDashboard from './pages/Dashboard/PhotographerDashboard';
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import Upload from './pages/Dashboard/Upload';
import Profile from './pages/Dashboard/Profile';
import AdminPhotos from './pages/Dashboard/AdminPhotos';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="explore" element={<Explore />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Login isRegister={true} />} />
          </Route>

          {/* Private Dashboard Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<PhotographerDashboard />} />
            <Route path="upload" element={<Upload />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute adminOnly>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="photos" element={<AdminPhotos />} />
          </Route>
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
