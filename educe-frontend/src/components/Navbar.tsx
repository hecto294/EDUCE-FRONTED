import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // ✅ OBTENER NOMBRE Y ROL
  const nombre = localStorage.getItem('userName') || 'Usuario';
  const apellido = localStorage.getItem('userApellido') || '';
  const nombreCompleto = `${nombre} ${apellido}`.trim();
  const userRole = localStorage.getItem('userRole') || 'user';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userApellido');
    localStorage.removeItem('userEmail');
    navigate('/');
  };

  // ✅ REDIRIGIR SEGÚN ROL
  const handleLogoClick = () => {
    if (userRole === 'admin') {
      navigate('/dashboard/admin');
    } else {
      navigate('/dashboard/user');
    }
  };

  return (
    <nav className="navbar-dashboard">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={handleLogoClick}>
          <i className="fas fa-graduation-cap"></i>
          <span>EDUCE</span>
        </div>

        <div className="navbar-actions">
          <div className="user-profile-nav">
            <i className="fas fa-user-circle"></i>
            <span>{nombreCompleto}</span>
          </div>
          <button className="btn-logout-nav" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i> Cerrar sesión
          </button>
          <button 
            className="menu-hamburger-nav"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu-nav">
          <div className="user-profile-mobile">
            <i className="fas fa-user-circle"></i>
            <span>{nombreCompleto}</span>
          </div>
          <button className="btn-logout-mobile" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i> Cerrar sesión
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;