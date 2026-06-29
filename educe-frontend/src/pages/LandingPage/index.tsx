import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './home.css';
import logoEduce from '../../assets/logo-educe.svg';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [openRole, setOpenRole] = useState<string | null>(null);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServicesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isServicesOpen) {
      setIsServicesOpen(true);
    }
    scrollToSection('servicios');
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isContactOpen) {
      setIsContactOpen(true);
    }
    scrollToSection('contacto');
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('home');
  };

  const toggleServicesClose = () => {
    if (isServicesOpen) {
      setIsServicesOpen(false);
    }
  };

  const toggleContactClose = () => {
    if (isContactOpen) {
      setIsContactOpen(false);
    }
  };

  const toggleRole = (role: string) => {
    if (openRole === role) {
      setOpenRole(null);
    } else {
      setOpenRole(role);
    }
  };

  const handleLoginClick = () => {
    navigate('/login');
  };

  const handleRegisterClick = () => {
    navigate('/register');
  };

  return (
    <div className="home-page">
      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">
            <i className="fas fa-graduation-cap"></i>
            <span>EDUCE</span>
          </div>

          <div className="navbar-links">
            <a href="#home" onClick={handleHomeClick}>Home</a>
            <a href="#servicios" onClick={handleServicesClick}>
              Servicios {isServicesOpen ? '▲' : '▼'}
            </a>
            <a href="#contacto" onClick={handleContactClick}>
              Contacto {isContactOpen ? '▲' : '▼'}
            </a>
          </div>

          <div className="navbar-buttons">
            <button className="btn-outline" onClick={handleLoginClick}>
              <i className="fas fa-sign-in-alt"></i> Iniciar sesión
            </button>
            <button className="btn-primary" onClick={handleRegisterClick}>
              <i className="fas fa-user-plus"></i> Registro
            </button>
            <button 
              className="menu-hamburger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="mobile-menu">
            <a href="#home" onClick={handleHomeClick}>Home</a>
            <a href="#servicios" onClick={handleServicesClick}>
              Servicios {isServicesOpen ? '▲' : '▼'}
            </a>
            <a href="#contacto" onClick={handleContactClick}>
              Contacto {isContactOpen ? '▲' : '▼'}
            </a>
            <hr />
            <button onClick={handleLoginClick}><i className="fas fa-sign-in-alt"></i> Iniciar sesión</button>
            <button onClick={handleRegisterClick}><i className="fas fa-user-plus"></i> Registro</button>
          </div>
        )}
      </nav>

      {/* ===== MAIN CONTENT ===== */}
      <main className="main-content">

        {/* ===== HERO CON LOGO DE FONDO ===== */}
        <section id="home" className="hero">
          {/* Logo de fondo */}
          <div className="hero-logo-bg"></div>

          <div className="hero-container">
            <div className="hero-content">
              <span className="hero-badge">
                <i className="fas fa-map-pin"></i> SENA CGMLTI · Bogotá D.C.
              </span>
              <h1>EDUCE</h1>
              <h2>— Asistente Virtual Educativo</h2>
              <p>Gestiona tu proceso académico, consulta notas, horarios y recibe recordatorios en tiempo real.</p>
            </div>

            <div className="hero-icons">
              <div className="hero-icon">
                <i className="fas fa-file-alt"></i>
                <span>Consultar notas</span>
              </div>
              <div className="hero-icon">
                <i className="fas fa-calendar-alt"></i>
                <span>Ver horarios</span>
              </div>
              <div className="hero-icon">
                <i className="fas fa-upload"></i>
                <span>Enviar trabajos</span>
              </div>
              <div className="hero-icon">
                <i className="fas fa-check-circle"></i>
                <span>Justificar inasistencias</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===== ROLES ===== */}
        <section id="roles" className="roles-section">
          <div className="roles-container">
            <div className="cards-grid">
              <div 
                className={`card-dark ${openRole === 'aprendiz' ? 'active' : ''}`}
                onClick={() => toggleRole('aprendiz')}
              >
                <div className="card-header">
                  <div className="card-icon-dark">
                    <i className="fas fa-user-graduate"></i>
                  </div>
                  <div className="card-content">
                    <h3 className="card-title-dark">Para Aprendices</h3>
                    <p className="card-subtitle">Haz clic para ver más</p>
                  </div>
                  <div className="card-arrow">
                    <i className={`fas fa-chevron-${openRole === 'aprendiz' ? 'up' : 'down'}`}></i>
                  </div>
                </div>
                <div className={`card-body ${openRole === 'aprendiz' ? 'open' : 'closed'}`}>
                  <ul className="card-list-dark">
                    <li><i className="fas fa-check-circle"></i> Consultar notas</li>
                    <li><i className="fas fa-check-circle"></i> Ver horarios</li>
                    <li><i className="fas fa-check-circle"></i> Enviar trabajos</li>
                    <li><i className="fas fa-check-circle"></i> Justificar inasistencias</li>
                  </ul>
                </div>
              </div>

              <div 
                className={`card-dark ${openRole === 'instructor' ? 'active' : ''}`}
                onClick={() => toggleRole('instructor')}
              >
                <div className="card-header">
                  <div className="card-icon-dark">
                    <i className="fas fa-chalkboard-teacher"></i>
                  </div>
                  <div className="card-content">
                    <h3 className="card-title-dark">Para Instructores</h3>
                    <p className="card-subtitle">Haz clic para ver más</p>
                  </div>
                  <div className="card-arrow">
                    <i className={`fas fa-chevron-${openRole === 'instructor' ? 'up' : 'down'}`}></i>
                  </div>
                </div>
                <div className={`card-body ${openRole === 'instructor' ? 'open' : 'closed'}`}>
                  <ul className="card-list-dark">
                    <li><i className="fas fa-check-circle"></i> Subir materiales</li>
                    <li><i className="fas fa-check-circle"></i> Registrar calificaciones</li>
                    <li><i className="fas fa-check-circle"></i> Publicar comunicados</li>
                  </ul>
                </div>
              </div>

              <div 
                className={`card-dark ${openRole === 'admin' ? 'active' : ''}`}
                onClick={() => toggleRole('admin')}
              >
                <div className="card-header">
                  <div className="card-icon-dark">
                    <i className="fas fa-user-cog"></i>
                  </div>
                  <div className="card-content">
                    <h3 className="card-title-dark">Administrador</h3>
                    <p className="card-subtitle">Haz clic para ver más</p>
                  </div>
                  <div className="card-arrow">
                    <i className={`fas fa-chevron-${openRole === 'admin' ? 'up' : 'down'}`}></i>
                  </div>
                </div>
                <div className={`card-body ${openRole === 'admin' ? 'open' : 'closed'}`}>
                  <ul className="card-list-dark">
                    <li><i className="fas fa-check-circle"></i> Gestión de usuarios</li>
                    <li><i className="fas fa-check-circle"></i> Reportes académicos</li>
                    <li><i className="fas fa-check-circle"></i> Control del sistema</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SERVICIOS ===== */}
        <section id="servicios" className="services-section">
          <div className="services-container">
            <div className="services-header-clickable" onClick={toggleServicesClose}>
              <h2>
                <i className="fas fa-cogs"></i> Nuestros Servicios
                <i className={`fas fa-chevron-${isServicesOpen ? 'up' : 'down'}`}></i>
              </h2>
              <p>Haz clic para {isServicesOpen ? 'ocultar' : 'ver'} nuestros servicios</p>
            </div>

            <div className={`services-content ${isServicesOpen ? 'open' : 'closed'}`}>
              <div className="services-grid">
                <div className="service-card">
                  <div className="service-icon"><i className="fas fa-chart-line"></i></div>
                  <h3>Gestión Académica</h3>
                  <p>Control de notas, horarios y seguimiento académico</p>
                </div>
                <div className="service-card">
                  <div className="service-icon"><i className="fas fa-users"></i></div>
                  <h3>Comunicación</h3>
                  <p>Canal directo entre instructores y aprendices</p>
                </div>
                <div className="service-card">
                  <div className="service-icon"><i className="fas fa-shield-alt"></i></div>
                  <h3>Control Administrativo</h3>
                  <p>Gestión de usuarios y reportes del sistema</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CONTACTO ===== */}
        <section id="contacto" className="contact-section">
          <div className="contact-container">
            <div className="contact-header-clickable" onClick={toggleContactClose}>
              <h2>
                <i className="fas fa-envelope"></i> Contacto
                <i className={`fas fa-chevron-${isContactOpen ? 'up' : 'down'}`}></i>
              </h2>
              <p>Haz clic para {isContactOpen ? 'ocultar' : 'ver'} nuestra información de contacto</p>
            </div>

            <div className={`contact-content ${isContactOpen ? 'open' : 'closed'}`}>
              <div className="contact-grid-three">
                <div className="contact-form">
                  <h3><i className="fas fa-question-circle"></i> Cuestionario</h3>
                  <form>
                    <div className="form-group">
                      <label>Nombre</label>
                      <input type="text" placeholder="Tu nombre completo" />
                    </div>
                    <div className="form-group">
                      <label>Correo</label>
                      <input type="email" placeholder="tucorreo@ejemplo.com" />
                    </div>
                    <div className="form-group">
                      <label>Mensaje</label>
                      <textarea rows={3} placeholder="Escribe tu mensaje aquí..."></textarea>
                    </div>
                    <button type="submit" className="btn-submit">
                      <i className="fas fa-paper-plane"></i> Enviar mensaje
                    </button>
                  </form>
                </div>

                <div className="contact-info">
                  <h3><i className="fas fa-address-card"></i> Datos</h3>
                  <div className="info-item">
                    <i className="fas fa-envelope"></i>
                    <div>
                      <span>Correo</span>
                      <a href="mailto:contacto@educse.edu">contacto@educse.edu</a>
                    </div>
                  </div>
                  <div className="info-item">
                    <i className="fas fa-phone-alt"></i>
                    <div>
                      <span>Teléfono</span>
                      <p>300 123 4567</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <i className="fas fa-clock"></i>
                    <div>
                      <span>Horario</span>
                      <p>Lunes a Viernes</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <i className="fas fa-map-pin"></i>
                    <div>
                      <span>Ubicación</span>
                      <p>SENA CGMLTI · San Jorge Sur, Bogotá</p>
                    </div>
                  </div>
                  <div className="social">
                    <a href="#"><i className="fab fa-facebook"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                    <a href="#"><i className="fab fa-instagram"></i></a>
                    <a href="#"><i className="fab fa-youtube"></i></a>
                  </div>
                </div>

                <div className="contact-map">
                  <h3><i className="fas fa-map-marked-alt"></i> Mapa</h3>
                  <div className="map-card-small">
                    <div className="map-frame-small">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.785140536541!2d-74.083866!3d4.609710!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f99a0f9bb0e7d%3A0x5c7d0f8e5c3b2d4f!2sSENA%20CGMLTI!5e0!3m2!1ses!2sco!4v1700000000000"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        title="Mapa SENA CGMLTI"
                      ></iframe>
                    </div>
                    <div className="map-info-small">
                      <a href="#"><i className="fas fa-external-link-alt"></i> Abrir en Google Maps</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-col">
            <div className="footer-logo">
              <i className="fas fa-graduation-cap"></i> EDUCE
            </div>
            <p>Plataforma educativa integral del SENA para la gestión académica eficiente.</p>
          </div>
          <div className="footer-col">
            <h4>Navegación</h4>
            <a href="#home" onClick={handleHomeClick}>Home</a>
            <a href="#servicios" onClick={handleServicesClick}>Servicios</a>
            <a href="#contacto" onClick={handleContactClick}>Contacto</a>
          </div>
          <div className="footer-col">
            <h4>Legales</h4>
            <a href="#">Aviso de privacidad</a>
            <a href="#">Términos y condiciones</a>
          </div>
          <div className="footer-col">
            <h4>Síguenos</h4>
            <div className="footer-social">
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
            <p className="footer-email"><i className="fas fa-envelope"></i> contacto@educse.edu</p>
          </div>
        </div>
        <div className="footer-bottom">
          © 2026 EDUCE · Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;