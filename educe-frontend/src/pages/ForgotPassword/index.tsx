import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './forgot.css';
import api from '../../service/api';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!email.trim()) {
      setError('Por favor, ingresa tu correo electronico');
      setLoading(false);
      return;
    }

    try {
      const response = await api.post('/auth/recuperar', { 
        correo: email.trim().toLowerCase()
      });
      
      console.log('Respuesta del servidor:', response.data);
      
      setSuccess(`Se ha enviado un codigo de verificacion a ${email}`);
      
      setTimeout(() => {
        navigate(`/verify-code?email=${encodeURIComponent(email)}`);
      }, 1500);
      
    } catch (err: any) {
      console.error('Error:', err);
      
      let mensajeError = '';
      if (err.response?.data?.mensaje) {
        mensajeError = err.response.data.mensaje;
      } else if (err.response?.data?.message) {
        mensajeError = err.response.data.message;
      } else if (err.response?.status === 404) {
        mensajeError = 'El correo electronico no esta registrado.';
      } else if (err.code === 'ERR_NETWORK') {
        mensajeError = 'No se pudo conectar con el servidor. Verifica que el backend este corriendo.';
      } else {
        mensajeError = 'Error al enviar el codigo. Intenta nuevamente.';
      }
      
      setError(mensajeError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-container">
        <div className="forgot-card">
          <div className="forgot-header">
            <h1>
              <i className="fas fa-graduation-cap"></i> EDUCE
            </h1>
            <h2>Recuperar Contrasena</h2>
            <p>Ingresa tu correo y te enviaremos un codigo de verificacion de 6 digitos</p>
          </div>

          <form onSubmit={handleSubmit} className="forgot-form">
            {error && (
              <div className="alert-error">
                <i className="fas fa-exclamation-circle"></i> {error}
              </div>
            )}
            {success && (
              <div className="alert-success">
                <i className="fas fa-check-circle"></i> {success}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">
                <i className="fas fa-envelope"></i> Correo Electronico
              </label>
              <input
                id="email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
              <small>Prueba con: nn@ejemplo.com</small>
            </div>

            <button type="submit" className="btn-forgot" disabled={loading}>
              {loading ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                <>
                  <i className="fas fa-paper-plane"></i> Enviar Codigo de Verificacion
                </>
              )}
            </button>

            <div className="back-link">
              <Link to="/login">
                <i className="fas fa-arrow-left"></i> Volver al inicio de sesion
              </Link>
            </div>
          </form>
        </div>

        <div className="forgot-footer">
          <p>© 2026 EDUCE · Todos los derechos reservados</p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;