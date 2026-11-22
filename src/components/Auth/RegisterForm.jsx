/**
 * ==============================================================================
 * COMPONENTE: RegisterForm.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE COMPONENTE?
 * Renderiza el formulario de registro de nuevos clientes. Gestiona en su estado
 * local los campos de nombre completo, correo electrónico, contraseña y confirmación
 * de contraseña (`formData`), gestionando en tiempo real la eliminación de errores
 * al escribir y realizando la comprobación previa al envío con `validateRegisterForm`.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - 'react': Emplea el hook `useState` para gestionar los datos del formulario y los errores.
 * - '../../utils/validators': Importa `validateRegisterForm` para validar campos obligatorios,
 *   formato de email, longitud mínima y coincidencia entre ambas contraseñas.
 * - '../../pages/Auth/Auth.module.scss': Comparte estilos de formulario (.form, .field, .input, .error, etc.).
 * - Es importado y renderizado por: 'src/pages/Auth/Auth.jsx'.
 * ==============================================================================
 */

import { useState } from 'react';
import { validateRegisterForm } from '../../utils/validators';
import styles from '../../pages/Auth/Auth.module.scss';

const RegisterForm = () => {
  // Estado local para los campos del formulario de registro
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  // Estado local para los mensajes de error por campo
  const [errors, setErrors] = useState({});

  /**
   * Manejador de cambios en los inputs:
   * Sincroniza el valor del campo con el estado y limpia su mensaje de error si existía.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  /**
   * Manejador de envío:
   * Ejecuta las validaciones de negocio y procede si no hay inconsistencias.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: validationErrors, isValid } = validateRegisterForm(formData);
    setErrors(validationErrors);

    if (isValid) {
      alert('Formulario de registro válido (solo maquetación)');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* Campo: Nombre completo */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="register-name">
          Nombre completo
        </label>
        <input
          id="register-name"
          type="text"
          name="name"
          className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
          placeholder="Tu nombre"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}
      </div>

      {/* Campo: Correo electrónico */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="register-email">
          Email
        </label>
        <input
          id="register-email"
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
        <label className={styles.label} htmlFor="register-password">
          Contraseña
        </label>
        <input
          id="register-password"
          type="password"
          name="password"
          className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
          placeholder="Mínimo 6 caracteres"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <span className={styles.error}>{errors.password}</span>}
      </div>

      {/* Campo: Confirmar contraseña */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="register-confirm">
          Confirmar contraseña
        </label>
        <input
          id="register-confirm"
          type="password"
          name="confirmPassword"
          className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
          placeholder="Repite tu contraseña"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && <span className={styles.error}>{errors.confirmPassword}</span>}
      </div>

      {/* Botón de envío para dar de alta la cuenta */}
      <button type="submit" className={styles.submitBtn}>
        CREAR CUENTA
      </button>
    </form>
  );
};

export default RegisterForm;
