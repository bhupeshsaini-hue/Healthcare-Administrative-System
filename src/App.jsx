import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

// Public Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Admin Components
import AdminNavbar from './components/AdminNavbar';

// Public Pages
import Home from './pages/Home';
import Doctors from './pages/Doctors';
import Services from './pages/Services';
import Appointments from './pages/Appointments';
import DoctorProfile from './pages/DoctorProfile';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Profile from './pages/Profile';
import ForgotPassword from './pages/ForgotPassword';
import MyAppointments from './pages/MyAppointments';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import ManageDoctors from './pages/admin/ManageDoctors';
import AddDoctor from './pages/admin/AddDoctor';
import ManageServices from './pages/admin/ManageServices';
import AddService from './pages/admin/AddService';
import AdminAppointments from './pages/admin/Appointments';
import EditDoctor from './pages/admin/EditDoctor';
import EditService from './pages/admin/EditService';
import AdminUsers from './pages/admin/AdminUsers';
import AdminManagement from './pages/admin/AdminManagement';
import AdminLoginHistory from './pages/admin/AdminLoginHistory';
import AdminPayments from './pages/admin/AdminPayments';
import AdminReports from './pages/admin/AdminReports';

// Doctor Portal Pages
import DoctorLogin from './pages/doctor/DoctorLogin';
import DoctorPanel from './pages/doctor/DoctorPanel';

// Main layout for public pages
const MainLayout = () => {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: '74px', minHeight: 'calc(100vh - 200px)' }}> 
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

// Admin layout for admin pages
const AdminLayout = () => {
  return (
    <>
      <AdminNavbar />
      <div style={{ paddingTop: '74px', paddingBottom: '2rem', minHeight: 'calc(100vh - 74px)' }}>
        <Outlet />
      </div>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:id" element={<DoctorProfile />} />
          <Route path="/services" element={<Services />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="/my-appointments" element={
            <ProtectedRoute>
              <MyAppointments />
            </ProtectedRoute>
          } />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="doctors" element={<ManageDoctors />} />
          <Route path="doctors/add" element={<AddDoctor />} />
          <Route path="doctors/edit/:id" element={<EditDoctor />} />
          <Route path="services" element={<ManageServices />} />
          <Route path="services/add" element={<AddService />} />
          <Route path="services/edit/:id" element={<EditService />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="admins" element={<AdminManagement />} />
          <Route path="login-history" element={<AdminLoginHistory />} />
          <Route path="payments" element={<AdminPayments />} />
          <Route path="reports" element={<AdminReports />} />
        </Route>

        {/* Standalone Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Doctor Portal Routes */}
        <Route path="/doctorpanellogin" element={<DoctorLogin />} />
        <Route path="/doctorpanel" element={<DoctorPanel />} />
      </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;
