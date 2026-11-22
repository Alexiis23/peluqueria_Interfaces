/**
 * ==============================================================================
 * COMPONENTE: Hero.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE COMPONENTE?
 * Renderiza el banner principal de bienvenida (sección Hero) en la página de inicio.
 * Presenta la propuesta de valor del salón con tipografía destacada y acentos
 * dorados, botones de llamada a la acción (CTA) para explorar servicios y reservar
 * cita, y una barra de métricas de confianza (valoración de 4.9/5 con estrellas,
 * más de 2,400 clientes atendidos y ubicación).
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - 'react-icons/io5': Icono de flecha hacia abajo (`IoChevronDown`).
 * - 'react-icons/hi2': Icono de estrella (`HiStar`) para el puntaje de reseñas.
 * - './Hero.module.scss': Módulo de estilos SCSS con efectos de gradientes dorados y tipografía.
 * - Es importado y utilizado por: 'src/pages/Home/Home.jsx'.
 * ==============================================================================
 */

import { IoChevronDown } from 'react-icons/io5';
import { HiStar } from 'react-icons/hi2';
import styles from './Hero.module.scss';

const Hero = () => {
  return (
    <section className={styles.hero}>
      {/* Capa decorativa de gradiente dorado inferior */}
      <div className={styles.gradientOverlay} />

      <div className={styles.content}>
        {/* Subtítulo de bienvenida / Ubicación */}
        <p className={styles.subtitle}>SALÓN DE BELLEZA EN ALCALÁ DE HENARES</p>

        {/* Título principal con acento dorado en la palabra VISAGISMO */}
        <h1 className={styles.title}>
          EL ARTE DEL
          <span className={styles.titleGold}> VISAGISMO</span>
          <br />
          Y LA ALTA PELUQUERÍA
        </h1>

        {/* Descripción de la propuesta de valor */}
        <p className={styles.description}>
          Donde cada corte es una obra de arte y cada color, una expresión de tu
          <br />
          esencia. Atención personalizada y exclusiva por Andría.
        </p>

        {/* Botones de acción principales */}
        <div className={styles.buttons}>
          <a href="#" className={styles.btnExplorar}>
            EXPLORAR SERVICIOS
            <IoChevronDown className={styles.btnIcon} />
          </a>
          <a href="#" className={styles.btnReservar}>
            RESERVAR CITA
          </a>
        </div>

        {/* Indicadores de confianza y métricas clave (Stats) */}
        <div className={styles.stats}>
          {/* Valoración promedio en estrellas */}
          <div className={styles.statItem}>
            <div className={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <HiStar key={i} />
              ))}
            </div>
            <span className={styles.statText}>4.9/5</span>
          </div>

          <div className={styles.statDivider} />

          {/* Cantidad de clientes satisfechos */}
          <div className={styles.statItem}>
            <span className={styles.statText}>+2,400 clientes</span>
          </div>

          <div className={styles.statDivider} />

          {/* Ciudad / Ubicación */}
          <div className={styles.statItem}>
            <span className={styles.statText}>Alcalá de Henares</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
