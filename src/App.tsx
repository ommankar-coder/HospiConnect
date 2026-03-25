import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { HospitalProvider } from '@/context/HospitalContext';
import { AuthProvider } from '@/context/AuthContext';
import MainLayout from '@/layouts/MainLayout';
import AdminDashboard from '@/pages/AdminDashboard';
import StaffDashboard from '@/pages/StaffDashboard';
import PatientDashboard from '@/pages/PatientDashboard';
import WardStaff from '@/pages/WardStaff';
import QueueDisplay from '@/pages/QueueDisplay';
import DoctorDashboard from '@/pages/DoctorDashboard';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';
import { ProtectedRoute } from '@/components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <HospitalProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<MainLayout />}>
                {/* Admin Role Only */}
                <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                  <Route index element={<AdminDashboard />} />
                </Route>
                
                {/* Staff Access (Includes admin for convenience) */}
                <Route element={<ProtectedRoute allowedRoles={['admin', 'staff']} />}>
                  <Route path="staff" element={<StaffDashboard />} />
                  <Route path="ward" element={<WardStaff />} />
                  <Route path="doctor" element={<DoctorDashboard />} />
                </Route>
                
                {/* Patient Access (Includes staff/admin) */}
                <Route path="patient" element={<PatientDashboard />} />
                <Route path="queue" element={<QueueDisplay />} />
                
                {/* Fallback based on user role handled by custom logic or simple redirect */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" />
      </HospitalProvider>
    </AuthProvider>
  );
}

export default App;
