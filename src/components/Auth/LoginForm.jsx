import { useState } from 'react';
import { validateLoginForm } from '../../utils/validators';
import styles from '../../pages/Auth/Auth.module.scss';

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
    const { errors: validationErrors, isValid } = validateLoginForm(formData);
    setErrors(validationErrors);

    if (isValid) {
      alert('Formulario de login válido (solo maquetación)');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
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

      <a href="#" className={styles.forgotLink}>
        ¿Olvidaste tu contraseña?
      </a>

      <button type="submit" className={styles.submitBtn}>
        INICIAR SESIÓN
      </button>
    </form>
  );
};

export default LoginForm;

