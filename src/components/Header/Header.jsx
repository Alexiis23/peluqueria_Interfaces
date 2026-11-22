/**
 * ==============================================================================
 * COMPONENTE: Header.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE COMPONENTE?
 * Renderiza la barra de navegación superior (Navbar) fija de la web.
 * Contiene el logo de la marca (con icono de tijeras), los enlaces de navegación
 * principales (Servicios, Tienda, Ubicación) y los accesos directos de usuario:
 * carrito de compras, enlace al login/registro (/auth) y botón para reservar cita.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - 'react-router-dom': Provee el componente <Link> para navegar entre rutas sin
 *   recargar la página.
 * - 'react-icons/pi' y 'react-icons/hi2': Iconos visuales (tijeras, bolsa de compras, usuario).
 * - './Header.module.scss': Módulo de estilos SCSS específico para este componente.
 * - Es importado y utilizado por: 'src/layouts/MainLayout.jsx'.
 * ==============================================================================
 */

import { Link } from 'react-router-dom';
import { PiScissors } from 'react-icons/pi';
import { HiOutlineShoppingBag, HiOutlineUser } from 'react-icons/hi2';
import styles from './Header.module.scss';

const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {/* 1. Logotipo de la marca: Redirige a la página principal ('/') */}
        <Link to="/" className={styles.logo}>
          <PiScissors className={styles.logoIcon} />
          <span className={styles.logoText}>ANDRIA GLYNIS</span>
        </Link>

        {/* 2. Menú de navegación principal con enlaces internos */}
        <ul className={styles.menu}>
          <li>
            <Link to="/servicios" className={styles.menuLink}>SERVICIOS</Link>
          </li>
          <li>
            <Link to="/tienda" className={styles.menuLink}>TIENDA</Link>
          </li>
          <li>
            <Link to="#" className={styles.menuLink}>UBICACIÓN</Link>
          </li>
        </ul>

        {/* 3. Zona de acciones: Carrito, acceso a cuenta y llamada a la acción */}
        <div className={styles.actions}>
          {/* Botón/Icono del carrito */}
          <Link to="#" className={styles.cartIcon} aria-label="Carrito de compras">
            <HiOutlineShoppingBag />
          </Link>

          {/* Enlace a la pantalla de Login y Registro ('/auth') */}
          <Link to="/auth" className={styles.loginLink}>
            <HiOutlineUser className={styles.loginIcon} />
            <span>INICIAR SESIÓN</span>
          </Link>

          {/* Botón destacado para agendar cita */}
          <Link to="#" className={styles.btnReservar}>
            RESERVAR CITA
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
