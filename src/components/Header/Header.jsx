import { Link } from 'react-router-dom';
import { PiScissors } from 'react-icons/pi';
import { HiOutlineShoppingBag, HiOutlineUser } from 'react-icons/hi2';
import styles from './Header.module.scss';

const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <PiScissors className={styles.logoIcon} />
          <span className={styles.logoText}>ANDRIA GLYNIS</span>
        </Link>

        {/* Menú de navegación */}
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

        {/* Acciones */}
        <div className={styles.actions}>
          <Link to="#" className={styles.cartIcon} aria-label="Carrito de compras">
            <HiOutlineShoppingBag />
          </Link>
          <Link to="/auth" className={styles.loginLink}>
            <HiOutlineUser className={styles.loginIcon} />
            <span>INICIAR SESIÓN</span>
          </Link>
          <Link to="#" className={styles.btnReservar}>
            RESERVAR CITA
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
