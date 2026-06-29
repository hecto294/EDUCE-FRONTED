import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './login.css';
import api from '../../service/api';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const adminEmails = [
    'admin@educer.com',
    'admin@educe.com',
    'admin@edu.com'
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email.trim() || !password.trim()) {
      setError('Por favor, completa todos los campos');
      setLoading(false);
      return;
    }

    try {
      console.log('📤 Enviando login:', { correo: email });

      const response = await api.post('/auth/login', {
        correo: email,
        password: password,
      });
      
      console.log('📤 Respuesta del login:', response.data);
      
      // ✅ DETECTAR ROL
      let role = 'user';
      
      // 1. Si el correo está en la lista de admins → admin
      if (adminEmails.includes(email)) {
        role = 'admin';
        console.log('✅ ADMIN detectado por correo');
      } 
      // 2. Si el backend devuelve role
      else if (response.data.role) {
        role = response.data.role;
      } 
      // 3. Si el backend devuelve rol
      else if (response.data.rol) {
        role = response.data.rol;
      }
      // 4. Si el backend devuelve tipo
      else if (response.data.tipo) {
        role = response.data.tipo;
      }
      
      // ✅ OBTENER NOMBRE Y APELLIDO
      const nombre = response.data.nombre || 
                     response.data.nombres || 
                     response.data.name || 
                     email.split('@')[0] || 
                     'Usuario';
      
      const apellido = response.data.apellido || 
                       response.data.apellidos || 
                       response.data.lastName || 
                       '';
      
      // ✅ GUARDAR DATOS
      localStorage.setItem('token', response.data.token || 'fake-token');
      localStorage.setItem('userRole', role);  // ← CRUCIAL: guardar el rol
      localStorage.setItem('userName', nombre);
      localStorage.setItem('userApellido', apellido);
      localStorage.setItem('userEmail', response.data.correo || email);
      localStorage.setItem('userId', response.data.idusuario || '');
      
      console.log('✅ Nombre:', nombre);
      console.log('✅ Rol guardado en localStorage:', role);
      console.log('✅ Token guardado:', localStorage.getItem('token') ? '✅ Sí' : '❌ No');
      
      // ✅ REDIRECCIÓN SEGÚN ROL
      if (role === 'admin') {
        console.log('🚀 REDIRIGIENDO A /dashboard/admin');
        // Forzar navegación con window.location
        window.location.href = '/dashboard/admin';
      } else {
        console.log('🚀 REDIRIGIENDO A /dashboard/user');
        window.location.href = '/dashboard/user';
      }
      
    } catch (err: any) {
      console.error('❌ Error en login:', err);
      
      let mensajeError = '';
      if (err.response?.data?.mensaje) {
        mensajeError = err.response.data.mensaje;
      } else if (err.response?.data?.message) {
        mensajeError = err.response.data.message;
      } else if (err.response?.status === 401) {
        mensajeError = 'Credenciales incorrectas. Verifica tu correo y contraseña.';
      } else if (err.code === 'ERR_NETWORK') {
        mensajeError = 'No se pudo conectar con el servidor. Verifica que el backend esté corriendo.';
      } else {
        mensajeError = 'Error al iniciar sesión. Intenta nuevamente.';
      }
      
      setError(mensajeError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1>
              <i className="fas fa-graduation-cap"></i> EDUCE
            </h1>
            <h2>Iniciar Sesión</h2>
            <p>Ingresa tus credenciales para acceder al sistema</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="alert-error">
                <i className="fas fa-exclamation-circle"></i> {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">
                <i className="fas fa-envelope"></i> Correo Electrónico
              </label>
              <input
                id="email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <i className="fas fa-lock"></i> Contraseña
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" /> Recordarme
              </label>
              <Link to="/forgot-password" className="forgot-link">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <button type="submit" className="btn-login" disabled={loading}>
              {loading ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                <><i className="fas fa-sign-in-alt"></i> Iniciar Sesión</>
              )}
            </button>

            <div className="register-link">
              ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
            </div>
          </form>
        </div>

        <div className="login-footer">
          <p>© 2026 EDUCE · Todos los derechos reservados</p>
        </div>
      </div>
    </div>
  );
};

export default Login;