/**
 * ==============================================================================
 * COMPONENTE: Footer.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE COMPONENTE?
 * Renderiza el pie de página global del sitio web, distribuido en 4 columnas:
 * 1. Marca, lema y enlaces a redes sociales (Instagram, Facebook, TikTok).
 * 2. Enlaces de navegación rápida.
 * 3. Horarios de apertura del salón de belleza.
 * 4. Datos de contacto (dirección en Alcalá de Henares, teléfono y email).
 * Además incluye una barra inferior con el copyright y enlaces legales.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - 'react-icons/pi', 'react-icons/hi2', 'react-icons/fa6': Librerías de iconos para
 *   redes sociales y datos de contacto.
 * - './Footer.module.scss': Módulo de estilos SCSS específico para este pie de página.
 * - Es importado y utilizado por: 'src/layouts/MainLayout.jsx'.
 * ==============================================================================
 */

import { PiScissors } from 'react-icons/pi';
import { HiOutlineMapPin, HiOutlinePhone, HiOutlineEnvelope } from 'react-icons/hi2';
import { FaInstagram, FaFacebookF, FaTiktok } from 'react-icons/fa6';
import styles from './Footer.module.scss';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Columna 1 — Logotipo, lema y redes sociales */}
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

        {/* Columna 2 — Enlaces de navegación rápida */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>ENLACES</h4>
          <ul className={styles.linkList}>
            <li><a href="#">Servicios</a></li>
            <li><a href="#">Tienda</a></li>
            <li><a href="#">Ubicación</a></li>
            <li><a href="#">Reservar Cita</a></li>
          </ul>
        </div>

        {/* Columna 3 — Horarios de atención al cliente */}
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

        {/* Columna 4 — Información de contacto directo */}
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

      {/* Barra inferior: Derechos de autor y avisos de privacidad */}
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
