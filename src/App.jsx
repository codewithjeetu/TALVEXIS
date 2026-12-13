import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import LoadingScreen from './components/common/LoadingScreen';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const StudentDashboard = lazy(() => import('./pages/dashboards/StudentDashboard'));
const IndustryDashboard = lazy(() => import('./pages/dashboards/IndustryDashboard'));
const AcademicianDashboard = lazy(() => import('./pages/dashboards/AcademicianDashboard'));
const InstitutionDashboard = lazy(() => import('./pages/dashboards/InstitutionDashboard'));
const AdminDashboard = lazy(() => import('./pages/dashboards/AdminDashboard'));

function PageTitleManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const routeTitles = {
      '/': 'TALVEXIS – Intelligent Academia–Industry Collaboration Platform',
      '/about': 'About TALVEXIS | Team THE VISIONARIES (SIH26044)',
      '/login': 'Sign In | TALVEXIS',
      '/register': 'Create Account | TALVEXIS',
    };
    if (routeTitles[pathname]) {
      document.title = routeTitles[pathname];
    }
  }, [pathname]);

  return null;
}

function ProtectedRoute({ allowedRole, children }) {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRole && currentUser.role !== allowedRole) {
    return <Navigate to={`/dashboard/${currentUser.role}`} replace />;
  }
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <PageTitleManager />
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              <Route
                path="/dashboard/student"
                element={
                  <ProtectedRoute allowedRole="student">
                    <StudentDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/industry"
                element={
                  <ProtectedRoute allowedRole="industry">
                    <IndustryDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/academician"
                element={
                  <ProtectedRoute allowedRole="academician">
                    <AcademicianDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/institution"
                element={
                  <ProtectedRoute allowedRole="institution">
                    <InstitutionDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/admin"
                element={
                  <ProtectedRoute allowedRole="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}
