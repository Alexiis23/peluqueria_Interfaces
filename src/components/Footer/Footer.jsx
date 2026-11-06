import { PiScissors } from 'react-icons/pi';
import { HiOutlineMapPin, HiOutlinePhone, HiOutlineEnvelope } from 'react-icons/hi2';
import { FaInstagram, FaFacebookF, FaTiktok } from 'react-icons/fa6';
import styles from './Footer.module.scss';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Columna 1 — Logo y descripción */}
        <div className={styles.column}>
          <div className={styles.logo}>
            <PiScissors className={styles.logoIcon} />
            <span className={styles.logoText}>ANDRIA GLYNIS</span>
          </div>
          <p className={styles.logoDescription}>
            Salón de belleza y alta peluquería en Alcalá de Henares. 
            Donde cada corte es una obra de arte.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialLink} aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" className={styles.socialLink} aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" className={styles.socialLink} aria-label="TikTok">
              <FaTiktok />
            </a>
          </div>
        </div>

        {/* Columna 2 — Enlaces rápidos */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>ENLACES</h4>
          <ul className={styles.linkList}>
            <li><a href="#">Servicios</a></li>
            <li><a href="#">Tienda</a></li>
            <li><a href="#">Ubicación</a></li>
            <li><a href="#">Reservar Cita</a></li>
          </ul>
        </div>

        {/* Columna 3 — Horario */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>HORARIO</h4>
          <ul className={styles.scheduleList}>
            <li>
              <span className={styles.scheduleDay}>Lunes - Viernes</span>
              <span className={styles.scheduleTime}>9:00 — 20:00</span>
            </li>
            <li>
              <span className={styles.scheduleDay}>Sábados</span>
              <span className={styles.scheduleTime}>9:00 — 14:00</span>
            </li>
            <li>
              <span className={styles.scheduleDay}>Domingos</span>
              <span className={styles.scheduleTime}>Cerrado</span>
            </li>
          </ul>
        </div>

        {/* Columna 4 — Contacto */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>CONTACTO</h4>
          <ul className={styles.contactList}>
            <li>
              <HiOutlineMapPin className={styles.contactIcon} />
              <span>Calle Mayor 12, Alcalá de Henares</span>
            </li>
            <li>
              <HiOutlinePhone className={styles.contactIcon} />
              <span>+34 918 123 456</span>
            </li>
            <li>
              <HiOutlineEnvelope className={styles.contactIcon} />
              <span>info@andriaglynis.es</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Barra inferior */}
      <div className={styles.bottom}>
        <p>© 2026 Andria Glynis. Todos los derechos reservados.</p>
        <div className={styles.bottomLinks}>
          <a href="#">Política de Privacidad</a>
          <a href="#">Aviso Legal</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

