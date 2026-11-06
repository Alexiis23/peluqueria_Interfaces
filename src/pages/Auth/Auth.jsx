import { useState } from 'react';
import { PiScissors } from 'react-icons/pi';
import LoginForm from '../../components/Auth/LoginForm';
import RegisterForm from '../../components/Auth/RegisterForm';
import styles from './Auth.module.scss';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <section className={styles.auth}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logoArea}>
          <PiScissors className={styles.logoIcon} />
          <span className={styles.logoText}>ANDRIA GLYNIS</span>
        </div>

        {/* Pestañas para alternar */}
        <div className={styles.tabs}>
          <button
            type="button"
            className={`${styles.tab} ${isLogin ? styles.tabActive : ''}`}
            onClick={() => setIsLogin(true)}
          >
            INICIAR SESIÓN
          </button>
          <button
            type="button"
            className={`${styles.tab} ${!isLogin ? styles.tabActive : ''}`}
            onClick={() => setIsLogin(false)}
          >
            CREAR CUENTA
          </button>
        </div>

        {/* Formularios modulares */}
        {isLogin ? <LoginForm /> : <RegisterForm />}

        {/* Toggle inferior */}
        <p className={styles.switchText}>
          {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
          <button
            type="button"
            className={styles.switchBtn}
            onClick={() => setIsLogin((prev) => !prev)}
          >
            {isLogin ? 'Crear cuenta' : 'Iniciar sesión'}
          </button>
        </p>
      </div>
    </section>
  );
};

export default Auth;
