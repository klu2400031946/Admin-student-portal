import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

// Layouts
import { MainLayout } from './components/Layout/MainLayout';

// Pages
import { LandingPage } from './pages/General/LandingPage';
import { Login } from './pages/Auth/Login';
import { Register } from './pages/Auth/Register';
import { NotFound } from './pages/General/NotFound';
import { Profile } from './pages/General/Profile';

// Student Pages
import { StudentDashboard } from './pages/Student/StudentDashboard';
import { ProjectSubmission } from './pages/Student/ProjectSubmission';
import { StudentAssignments } from './pages/Student/StudentAssignments';
import { PeerReview } from './pages/Student/PeerReview';
import { Feedback } from './pages/Student/Feedback';

// Teacher Pages
import { TeacherDashboard } from './pages/Teacher/TeacherDashboard';
import { AdminManagement } from './pages/Teacher/AdminManagement';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route element={<MainLayout />}>
            {/* Student Routes */}
            <Route path="/student">
              <Route path="dashboard" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              } />
              <Route path="submit" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <ProjectSubmission />
                </ProtectedRoute>
              } />
              <Route path="assignments" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentAssignments />
                </ProtectedRoute>
              } />
              <Route path="reviews" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <PeerReview />
                </ProtectedRoute>
              } />
              <Route path="feedback" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <Feedback />
                </ProtectedRoute>
              } />
            </Route>

            {/* Teacher Routes */}
            <Route path="/teacher">
              <Route path="dashboard" element={
                <ProtectedRoute allowedRoles={['teacher']}>
                  <TeacherDashboard />
                </ProtectedRoute>
              } />
              <Route path="assignments" element={
                <ProtectedRoute allowedRoles={['teacher']}>
                  <AdminManagement />
                </ProtectedRoute>
              } />
            </Route>

            {/* Common Protected Routes */}
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
