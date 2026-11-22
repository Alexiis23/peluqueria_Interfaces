/**
 * ==============================================================================
 * PÁGINA: Auth.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTA PÁGINA?
 * Es la vista contenedora para la autenticación de usuarios. Gestiona el estado
 * local `isLogin` para permitir alternar fluidamente entre el formulario de inicio
 * de sesión (`LoginForm`) y el formulario de registro (`RegisterForm`) mediante
 * pestañas superiores o un enlace inferior.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - 'react': Utiliza el hook `useState` para controlar la pestaña activa (Login vs Registro).
 * - 'react-icons/pi': Icono de tijeras (`PiScissors`) para el encabezado de la tarjeta.
 * - '../../components/Auth/LoginForm': Componente del formulario de acceso.
 * - '../../components/Auth/RegisterForm': Componente del formulario de creación de cuenta.
 * - './Auth.module.scss': Módulo de estilos SCSS para la tarjeta central, pestañas y botones.
 * - Es importado y renderizado por: 'src/App.jsx' en la ruta '/auth'.
 * ==============================================================================
 */

import { useState } from 'react';
import { PiScissors } from 'react-icons/pi';
import LoginForm from '../../components/Auth/LoginForm';
import RegisterForm from '../../components/Auth/RegisterForm';
import styles from './Auth.module.scss';

const Auth = () => {
  // Estado booleano: true = pestaña de Iniciar Sesión, false = pestaña de Crear Cuenta
  const [isLogin, setIsLogin] = useState(true);

  return (
    <section className={styles.auth}>
      <div className={styles.card}>
        {/* 1. Cabecera con logotipo de la marca */}
        <div className={styles.logoArea}>
          <PiScissors className={styles.logoIcon} />
          <span className={styles.logoText}>ANDRIA GLYNIS</span>
        </div>

        {/* 2. Pestañas interactivas para alternar entre Login y Registro */}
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

        {/* 3. Renderizado condicional: Muestra LoginForm o RegisterForm según el estado actual */}
        {isLogin ? <LoginForm /> : <RegisterForm />}

        {/* 4. Enlace inferior para alternar de vista con un solo clic */}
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
