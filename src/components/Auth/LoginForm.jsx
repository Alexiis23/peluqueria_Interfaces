/**
 * ==============================================================================
 * COMPONENTE: LoginForm.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE COMPONENTE?
 * Renderiza el formulario de inicio de sesión (Login). Gestiona los campos de
 * correo electrónico y contraseña en su estado local (`formData`), limpia los
 * mensajes de error en tiempo real al escribir y valida los datos antes del
 * envío mediante la función de utilidad `validateLoginForm`.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - 'react': Emplea el hook `useState` para el control de inputs y errores de validación.
 * - '../../utils/validators': Importa `validateLoginForm` para comprobar formato de email
 *   y longitud de contraseña.
 * - '../../pages/Auth/Auth.module.scss': Utiliza las clases SCSS de formulario (.form, .field, .inputError, etc.).
 * - Es importado y renderizado por: 'src/pages/Auth/Auth.jsx'.
 * ==============================================================================
 */

import { useState } from 'react';
import { validateLoginForm } from '../../utils/validators';
import styles from '../../pages/Auth/Auth.module.scss';

const LoginForm = () => {
  // Estado para capturar los valores de los inputs del formulario
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Estado para almacenar mensajes de error por campo ({ email: '...', password: '...' })
  const [errors, setErrors] = useState({});

  /**
   * Manejador de cambios en los inputs:
   * Actualiza el valor correspondiente en el estado formData y remueve el error del campo al escribir.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  /**
   * Manejador de envío de formulario:
   * Ejecuta la validación de negocio y, si no hay errores, procesa la autenticación.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: validationErrors, isValid } = validateLoginForm(formData);
    setErrors(validationErrors);

    if (isValid) {
      alert('Formulario de login válido (solo maquetación)');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* Campo: Correo Electrónico */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="login-email">
          Email
        </label>
        <input
          id="login-email"
          type="email"
          name="email"
          className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          placeholder="tu@email.com"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className={styles.error}>{errors.email}</span>}
      </div>

      {/* Campo: Contraseña */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="login-password">
          Contraseña
        </label>
        <input
          id="login-password"
          type="password"
          name="password"
          className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <span className={styles.error}>{errors.password}</span>}
      </div>

      {/* Enlace de recuperación de credenciales */}
      <a href="#" className={styles.forgotLink}>
        ¿Olvidaste tu contraseña?
      </a>

      {/* Botón de acción principal de envío */}
      <button type="submit" className={styles.submitBtn}>
        INICIAR SESIÓN
      </button>
    </form>
  );
};

export default LoginForm;
