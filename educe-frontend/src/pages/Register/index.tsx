import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './register.css';
import api from '../../service/api';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    confirmPassword: '',
    terminos: '',
  });
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const validatePassword = (password: string) => {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push('Minimo 8 caracteres');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Al menos una mayuscula');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Al menos una minuscula');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Al menos un numero');
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('Al menos un caracter especial');
    }
    
    return errors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData({
      ...formData,
      [id]: value,
    });

    if (errors[id as keyof typeof errors]) {
      setErrors({
        ...errors,
        [id]: '',
      });
    }
  };

  const handleTerminosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAceptaTerminos(e.target.checked);
    if (errors.terminos) {
      setErrors({
        ...errors,
        terminos: '',
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors = {
      nombre: '',
      apellido: '',
      email: '',
      password: '',
      confirmPassword: '',
      terminos: '',
    };
    let isValid = true;

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
      isValid = false;
    }

    if (!formData.apellido.trim()) {
      newErrors.apellido = 'El apellido es requerido';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'El correo electronico es requerido';
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Correo electronico invalido';
      isValid = false;
    }

    const passwordErrors = validatePassword(formData.password);
    if (passwordErrors.length > 0) {
      newErrors.password = passwordErrors.join(', ');
      isValid = false;
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
      isValid = false;
    }

    if (!aceptaTerminos) {
      newErrors.terminos = 'Debes aceptar los terminos y condiciones';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    const datosEnviar = {
      nombre: formData.nombre,
      apellido: formData.apellido,
      correo: formData.email,
      password: formData.password,
    };

    console.log('📤 Enviando registro:', datosEnviar);

    try {
      // 1. Registrar usuario (el backend asigna rol por defecto)
      const response = await api.post('/auth/register', datosEnviar);
      console.log('✅ Registro exitoso:', response.data);
      
      // 2. Iniciar sesión automáticamente
      const loginResponse = await api.post('/auth/login', {
        correo: formData.email,
        password: formData.password,
      });
      
      console.log('✅ Login automático:', loginResponse.data);
      
      // 3. Detectar rol
      let role = loginResponse.data.role || 
                 loginResponse.data.rol || 
                 loginResponse.data.tipo || 
                 'user';
      
      // ✅ Si el correo es admin, forzar rol admin
      const adminEmails = ['admin@educer.com', 'admin@educe.com'];
      if (adminEmails.includes(formData.email)) {
        role = 'admin';
      }
      
      // 4. Guardar datos
      localStorage.setItem('token', loginResponse.data.token);
      localStorage.setItem('userRole', role);
      localStorage.setItem('userName', loginResponse.data.nombre || formData.nombre);
      localStorage.setItem('userEmail', loginResponse.data.correo || formData.email);
      localStorage.setItem('userId', loginResponse.data.idusuario || '');
      
      setSuccess('¡Registro exitoso! Redirigiendo al dashboard...');
      
      // 5. Redirigir según rol
      setTimeout(() => {
        if (role === 'admin') {
          navigate('/dashboard/admin');
        } else if (role === 'instructor') {
          navigate('/dashboard/instructor');
        } else {
          navigate('/dashboard/user');
        }
      }, 1500);
      
    } catch (err: any) {
      console.error('❌ Error:', err);
      
      let mensajeError = '';
      if (err.response?.data?.mensaje) {
        mensajeError = err.response.data.mensaje;
      } else if (err.response?.data?.message) {
        mensajeError = err.response.data.message;
      } else if (err.response?.status === 409) {
        mensajeError = 'El correo electronico ya esta registrado.';
      } else if (err.response?.status === 400) {
        mensajeError = 'Datos invalidos. Verifica la informacion ingresada.';
      } else if (err.response?.status === 500) {
        mensajeError = 'Error interno del servidor. Intenta mas tarde.';
      } else {
        mensajeError = 'Error al registrar usuario. Intenta nuevamente.';
      }
      
      setError(mensajeError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-card">
          <div className="register-header">
            <h1>
              <i className="fas fa-graduation-cap"></i> EDUCE
            </h1>
            <h2>Crear Cuenta</h2>
            <p>Registrate para acceder al sistema educativo</p>
          </div>

          <form onSubmit={handleSubmit} className="register-form">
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

            <div className="form-row">
              <div className="form-group half">
                <label htmlFor="nombre">
                  <i className="fas fa-user"></i> Nombre
                </label>
                <input
                  id="nombre"
                  type="text"
                  placeholder="Tu nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className={errors.nombre ? 'error' : ''}
                />
                {errors.nombre && <span className="error-text">{errors.nombre}</span>}
              </div>

              <div className="form-group half">
                <label htmlFor="apellido">
                  <i className="fas fa-user"></i> Apellido
                </label>
                <input
                  id="apellido"
                  type="text"
                  placeholder="Tu apellido"
                  value={formData.apellido}
                  onChange={handleChange}
                  className={errors.apellido ? 'error' : ''}
                />
                {errors.apellido && <span className="error-text">{errors.apellido}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">
                <i className="fas fa-envelope"></i> Correo Electronico
              </label>
              <input
                id="email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <i className="fas fa-lock"></i> Contraseña
              </label>
              <input
                id="password"
                type="password"
                placeholder="Minimo 8 caracteres"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-text">{errors.password}</span>}
              <div className="password-requirements">
                <small>La contraseña debe contener:</small>
                <ul>
                  <li className={formData.password.length >= 8 ? 'valid' : 'invalid'}>
                    <i className={'fas ' + (formData.password.length >= 8 ? 'fa-check-circle' : 'fa-circle')}></i>
                    Minimo 8 caracteres
                  </li>
                  <li className={/[A-Z]/.test(formData.password) ? 'valid' : 'invalid'}>
                    <i className={'fas ' + (/[A-Z]/.test(formData.password) ? 'fa-check-circle' : 'fa-circle')}></i>
                    Al menos una mayuscula
                  </li>
                  <li className={/[a-z]/.test(formData.password) ? 'valid' : 'invalid'}>
                    <i className={'fas ' + (/[a-z]/.test(formData.password) ? 'fa-check-circle' : 'fa-circle')}></i>
                    Al menos una minuscula
                  </li>
                  <li className={/[0-9]/.test(formData.password) ? 'valid' : 'invalid'}>
                    <i className={'fas ' + (/[0-9]/.test(formData.password) ? 'fa-check-circle' : 'fa-circle')}></i>
                    Al menos un numero
                  </li>
                  <li className={/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? 'valid' : 'invalid'}>
                    <i className={'fas ' + (/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? 'fa-check-circle' : 'fa-circle')}></i>
                    Al menos un caracter especial
                  </li>
                </ul>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">
                <i className="fas fa-check-circle"></i> Confirmar Contraseña
              </label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Repite tu contraseña"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
              {formData.confirmPassword && formData.password === formData.confirmPassword && (
                <span className="valid-text">
                  <i className="fas fa-check-circle"></i> Las contraseñas coinciden
                </span>
              )}
            </div>

            <div className="form-group terminos-group">
              <label className="terminos-label">
                <input
                  type="checkbox"
                  checked={aceptaTerminos}
                  onChange={handleTerminosChange}
                  className={errors.terminos ? 'error' : ''}
                />
                <span className="terminos-text">
                  Acepto los 
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('Terminos y condiciones de EDUCE'); }}>
                    terminos y condiciones
                  </a> 
                  y la 
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('Politica de privacidad de EDUCE'); }}>
                    politica de privacidad
                  </a>
                </span>
              </label>
              {errors.terminos && <span className="error-text">{errors.terminos}</span>}
            </div>

            <button type="submit" className="btn-register" disabled={loading}>
              {loading ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                <>
                  <i className="fas fa-user-plus"></i> Registrarse
                </>
              )}
            </button>

            <div className="login-link">
              ¿Ya tienes cuenta? <Link to="/login">Inicia sesion aqui</Link>
            </div>
          </form>
        </div>

        <div className="register-footer">
          <p>© 2026 EDUCE · Todos los derechos reservados</p>
        </div>
      </div>
    </div>
  );
};

export default Register;