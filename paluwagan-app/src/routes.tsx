import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import MembersList from './pages/admin/MembersList';
import MemberDetail from './pages/admin/MemberDetail';
import ContributionsList from './pages/admin/ContributionsList';
import ShareValueSettings from './pages/admin/ShareValueSettings';
import MemberDashboard from './pages/member/MemberDashboard';
import MemberContributions from './pages/member/MemberContributions';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      {/* Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute allowedRole="admin">
            <AppLayout>
              <Routes>
                <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="/dashboard" element={<AdminDashboard />} />
                <Route path="/members" element={<MembersList />} />
                <Route path="/members/:id" element={<MemberDetail />} />
                <Route path="/contributions" element={<ContributionsList />} />
                <Route path="/settings/share-value" element={<ShareValueSettings />} />
              </Routes>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Member Routes */}
      <Route
        path="/member/*"
        element={
          <ProtectedRoute allowedRole="member">
            <AppLayout>
              <Routes>
                <Route path="/" element={<Navigate to="/member/dashboard" replace />} />
                <Route path="/dashboard" element={<MemberDashboard />} />
                <Route path="/contributions" element={<MemberContributions />} />
              </Routes>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;
