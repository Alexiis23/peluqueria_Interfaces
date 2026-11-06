import { useState } from 'react';
import { validateRegisterForm } from '../../utils/validators';
import styles from '../../pages/Auth/Auth.module.scss';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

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

      <button type="submit" className={styles.submitBtn}>
        CREAR CUENTA
      </button>
    </form>
  );
};

export default RegisterForm;

