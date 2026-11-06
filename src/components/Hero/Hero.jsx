import { IoChevronDown } from 'react-icons/io5';
import { HiStar } from 'react-icons/hi2';
import styles from './Hero.module.scss';

const Hero = () => {
  return (
    <section className={styles.hero}>
      {/* Capa de gradiente dorado inferior */}
      <div className={styles.gradientOverlay} />

      <div className={styles.content}>
        {/* Subtítulo */}
        <p className={styles.subtitle}>SALÓN DE BELLEZA EN ALCALÁ DE HENARES</p>

        {/* Título principal */}
        <h1 className={styles.title}>
          EL ARTE DEL
          <span className={styles.titleGold}> VISAGISMO</span>
          <br />
          Y LA ALTA PELUQUERÍA
        </h1>

        {/* Descripción */}
        <p className={styles.description}>
          Donde cada corte es una obra de arte y cada color, una expresión de tu
          <br />
          esencia. Atención personalizada y exclusiva por Andría.
        </p>

        {/* Botones */}
        <div className={styles.buttons}>
          <a href="#" className={styles.btnExplorar}>
            EXPLORAR SERVICIOS
            <IoChevronDown className={styles.btnIcon} />
          </a>
          <a href="#" className={styles.btnReservar}>
            RESERVAR CITA
          </a>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <div className={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <HiStar key={i} />
              ))}
            </div>
            <span className={styles.statText}>4.9/5</span>
          </div>

          <div className={styles.statDivider} />

          <div className={styles.statItem}>
            <span className={styles.statText}>+2,400 clientes</span>
          </div>

          <div className={styles.statDivider} />

          <div className={styles.statItem}>
            <span className={styles.statText}>Alcalá de Henares</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

