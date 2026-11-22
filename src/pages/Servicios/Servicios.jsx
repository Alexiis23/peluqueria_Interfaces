/**
 * ==============================================================================
 * PÁGINA: Servicios.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTA PÁGINA?
 * Renderiza la vista completa del catálogo de servicios de peluquería y estética.
 * Presenta una cabecera temática descriptiva, genera una cuadrícula dinámica
 * mapeando la lista de servicios disponibles mediante tarjetas modulares (`ServiceCard`)
 * y finaliza con una llamada a la acción (CTA) para consultas personalizadas.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - '../../data/serviciosData': Importa la constante `SERVICIOS_DATA` que contiene
 *   la información en bruto de cada servicio (id, icono, título, descripción, precio).
 * - '../../components/Servicios/ServiceCard': Componente hijo encargado de la estructura
 *   visual de cada tarjeta de servicio.
 * - './Servicios.module.scss': Módulo de estilos SCSS específico para esta página (heroMini, grid, cta).
 * - Es importado y renderizado por: 'src/App.jsx' en la ruta '/servicios'.
 * ==============================================================================
 */

import { SERVICIOS_DATA } from '../../data/serviciosData';
import ServiceCard from '../../components/Servicios/ServiceCard';
import styles from './Servicios.module.scss';

const Servicios = () => {
  return (
    <section className={styles.servicios}>
      {/* 1. Cabecera visual (Hero pequeño) de la sección de servicios */}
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

      {/* 2. Cuadrícula (Grid) dinámica: Recorre el array de servicios y renderiza un ServiceCard por cada elemento */}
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

      {/* 3. Llamada a la acción inferior (CTA) para clientes con necesidades especiales */}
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
