import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import VerifyCode from './pages/ForgotPassword/verify-code';
import ResetPassword from './pages/ForgotPassword/reset-password';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardUser from './pages/DashboardUser';
import SearchResults from './pages/SearchResults';
// ✅ Importar las páginas de las tarjetas de usuario
import Notas from './pages/Notas';
import Aprobadas from './pages/Aprobadas';
import Reprobadas from './pages/Reprobadas';
import Horas from './pages/Horas';
// ✅ Importar las páginas de las tarjetas de administrador
import AdminUsuarios from './pages/AdminUsuarios';
import AdminActivos from './pages/AdminActivos';
import AdminInactivos from './pages/AdminInactivos';
import AdminAdmins from './pages/AdminAdmins';

const App: React.FC = () => {
  const isAuthenticated = !!localStorage.getItem('token');
  const userRole = localStorage.getItem('userRole') || 'user';

  return (
    <Router>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-code" element={<VerifyCode />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/search" element={<SearchResults />} />
        
        {/* Rutas de las tarjetas de usuario */}
        <Route path="/notas" element={<Notas />} />
        <Route path="/aprobadas" element={<Aprobadas />} />
        <Route path="/reprobadas" element={<Reprobadas />} />
        <Route path="/horas" element={<Horas />} />
        
        {/* ✅ Rutas de las tarjetas de administrador */}
        <Route path="/admin/usuarios" element={<AdminUsuarios />} />
        <Route path="/admin/activos" element={<AdminActivos />} />
        <Route path="/admin/inactivos" element={<AdminInactivos />} />
        <Route path="/admin/admins" element={<AdminAdmins />} />
        
        {/* Rutas protegidas */}
        <Route 
          path="/dashboard/admin" 
          element={
            isAuthenticated && userRole === 'admin' ? (
              <DashboardAdmin />
            ) : (
              <Navigate to="/login" />
            )
          } 
        />
        <Route
          path="/dashboard/user"
          element={
            isAuthenticated && userRole === 'user' ? (
              <DashboardUser />
            ) : (
              <Navigate to="/login" />
            )
          } 
        />
        
        {/* Ruta por defecto */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;