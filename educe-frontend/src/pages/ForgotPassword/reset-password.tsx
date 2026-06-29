import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './forgot.css';

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  
  const email = localStorage.getItem('resetEmail') || '';
  
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!email) {
      navigate('/forgot-password');
    }
  }, [email, navigate]);

  const validatePassword = (password: string) => {
    const errors: string[] = [];
    
    if (password.length < 8) errors.push('Minimo 8 caracteres');
    if (!/[A-Z]/.test(password)) errors.push('Al menos una mayuscula');
    if (!/[a-z]/.test(password)) errors.push('Al menos una minuscula');
    if (!/[0-9]/.test(password)) errors.push('Al menos un numero');
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) errors.push('Al menos un caracter especial');
    
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (newPassword !== confirmPassword) {
      setError('Las contrasenas no coinciden');
      setLoading(false);
      return;
    }

    const passwordErrors = validatePassword(newPassword);
    if (passwordErrors.length > 0) {
      setError('La contrasena debe tener: ' + passwordErrors.join(', '));
      setLoading(false);
      return;
    }

    setTimeout(() => {
      setSuccess('Contrasena restablecida exitosamente');
      
      localStorage.removeItem('resetEmail');
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="forgot-page">
      <div className="forgot-container">
        <div className="forgot-card">
          <div className="forgot-header">
            <h1>
              <i className="fas fa-graduation-cap"></i> EDUCE
            </h1>
            <h2>Restablecer Contrasena</h2>
            <p>Ingresa tu nueva contrasena para <strong>{email}</strong></p>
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
              <label htmlFor="newPassword">
                <i className="fas fa-lock"></i> Nueva Contrasena
              </label>
              <input
                id="newPassword"
                type="password"
                placeholder="Minimo 8 caracteres"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                disabled={loading}
              />
              <small>Debe tener: mayuscula, minuscula, numero y caracter especial</small>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">
                <i className="fas fa-check-circle"></i> Confirmar Contrasena
              </label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Repite tu nueva contrasena"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button type="submit" className="btn-forgot" disabled={loading}>
              {loading ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                <>
                  <i className="fas fa-save"></i> Restablecer Contrasena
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

export default ResetPassword;