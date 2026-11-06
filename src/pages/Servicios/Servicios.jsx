import { SERVICIOS_DATA } from '../../data/serviciosData';
import ServiceCard from '../../components/Servicios/ServiceCard';
import styles from './Servicios.module.scss';

const Servicios = () => {
  return (
    <section className={styles.servicios}>
      {/* Hero pequeño */}
      <div className={styles.heroMini}>
        <p className={styles.subtitle}>LO QUE HACEMOS</p>
        <h1 className={styles.title}>
          NUESTROS <span className={styles.gold}>SERVICIOS</span>
        </h1>
        <p className={styles.description}>
          Cada servicio es una experiencia única, diseñada para resaltar tu belleza natural
          con las mejores técnicas y productos del mercado.
        </p>
      </div>

      {/* Grid de servicios modulares */}
      <div className={styles.grid}>
        {SERVICIOS_DATA.map((servicio) => (
          <ServiceCard
            key={servicio.id}
            icon={servicio.icon}
            title={servicio.title}
            description={servicio.description}
            precio={servicio.precio}
          />
        ))}
      </div>

      {/* CTA inferior */}
      <div className={styles.cta}>
        <p className={styles.ctaText}>¿No encuentras lo que buscas?</p>
        <a href="#" className={styles.ctaButton}>
          CONSULTAR DISPONIBILIDAD
        </a>
      </div>
    </section>
  );
};

export default Servicios;
