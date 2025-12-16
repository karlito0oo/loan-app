import { Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './pages/admin/AdminDashboard';
import MembersList from './pages/admin/MembersList';
import ContributionsList from './pages/admin/ContributionsList';
import AdminLoans from './pages/admin/AdminLoans';
import MemberDashboard from './pages/member/MemberDashboard';
import MemberContributions from './pages/member/MemberContributions';
import MemberLoans from './pages/member/MemberLoans';
import AppLayout from './components/AppLayout';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import MemberDetail from './pages/admin/MemberDetail';
import ShareValueSettings from './pages/admin/ShareValueSettings';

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
                <Route path="/loans" element={<AdminLoans />} />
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
                <Route path="/loans" element={<MemberLoans />} />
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
