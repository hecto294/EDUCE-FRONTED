import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import './forgot.css';
import api from '../../service/api';

const VerifyCode: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';
  
  const [codigo, setCodigo] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [intentos, setIntentos] = useState(3);

  useEffect(() => {
    if (!email) {
      navigate('/forgot-password');
    }
  }, [email, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (codigo.length !== 6) {
      setError('El codigo debe tener 6 digitos');
      setLoading(false);
      return;
    }

    try {
      const response = await api.post('/auth/verificar-codigo', {
        correo: email,
        codigo: codigo,
      });
      
      console.log('Codigo verificado:', response.data);
      
      setSuccess('Codigo verificado correctamente');
      
      setTimeout(() => {
        navigate(`/reset-password?email=${encodeURIComponent(email)}`);
      }, 1500);
      
    } catch (err: any) {
      console.error('Error:', err);
      
      setIntentos(intentos - 1);
      
      let mensajeError = '';
      if (err.response?.data?.mensaje) {
        mensajeError = err.response.data.mensaje;
      } else if (err.response?.status === 401) {
        mensajeError = `Codigo incorrecto. Te quedan ${intentos - 1} intentos.`;
      } else {
        mensajeError = 'Error al verificar el codigo. Intenta nuevamente.';
      }
      
      setError(mensajeError);
      
      if (intentos <= 1) {
        setError('Has agotado los intentos. Solicita un nuevo codigo.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReenviarCodigo = async () => {
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await api.post('/auth/reenviar-codigo', { correo: email });
      setSuccess('Se ha reenviado un nuevo codigo a tu correo');
      setIntentos(3);
    } catch (err: any) {
      setError('Error al reenviar el codigo. Intenta nuevamente.');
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
            <h2>Verificar Codigo</h2>
            <p>Ingresa el codigo de 6 digitos enviado a <strong>{email}</strong></p>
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
              <label htmlFor="codigo">
                <i className="fas fa-key"></i> Codigo de Verificacion
              </label>
              <input
                id="codigo"
                type="text"
                placeholder="Ingresa los 6 digitos"
                value={codigo}
                onChange={(e) => setCodigo(e.target.value.replace(/\D/g, '').slice(0, 6))}
                maxLength={6}
                required
                disabled={loading || intentos <= 0}
              />
              {/* ✅ ELIMINADO: Codigo de prueba: 123456 */}
              <small>Revisa la terminal del backend para obtener el codigo</small>
            </div>

            <div className="codigo-info">
              <span>Intentos restantes: {intentos}</span>
            </div>

            <button type="submit" className="btn-forgot" disabled={loading || intentos <= 0}>
              {loading ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                <>
                  <i className="fas fa-check"></i> Verificar Codigo
                </>
              )}
            </button>

            <div className="reenviar-link">
              <button 
                type="button" 
                onClick={handleReenviarCodigo}
                disabled={loading}
                className="btn-reenviar"
              >
                <i className="fas fa-redo"></i> Reenviar Codigo
              </button>
            </div>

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

export default VerifyCode;