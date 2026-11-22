/**
 * ==============================================================================
 * COMPONENTE: ServiceCard.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE COMPONENTE?
 * Es un componente presentacional y reutilizable que representa la tarjeta
 * individual de un servicio. Muestra un icono descriptivo, el nombre del servicio,
 * una explicación detallada y la tarifa base de inicio.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - '../../pages/Servicios/Servicios.module.scss': Utiliza las clases CSS compartidas
 *   para las tarjetas (.card, .cardIcon, .cardTitle, .cardDescription, .cardPrecio).
 * - Es importado y renderizado por: 'src/pages/Servicios/Servicios.jsx'.
 *
 * PROPS QUE RECIBE:
 * - icon: Elemento JSX/icono representativo (ej: tijeras, peine, brocha).
 * - title: Título o nombre comercial del servicio (string).
 * - description: Breve descripción de lo que incluye el servicio (string).
 * - precio: Tarifa base o precio orientativo (string, ej: 'Desde 25€').
 * ==============================================================================
 */

import styles from '../../pages/Servicios/Servicios.module.scss';

const ServiceCard = ({ icon, title, description, precio }) => {
  return (
    <div className={styles.card}>
      {/* Contenedor del icono temático */}
      <div className={styles.cardIcon}>{icon}</div>

      {/* Nombre del servicio */}
      <h3 className={styles.cardTitle}>{title}</h3>

      {/* Detalle o explicación del servicio */}
      <p className={styles.cardDescription}>{description}</p>

      {/* Precio inicial */}
      <span className={styles.cardPrecio}>{precio}</span>
    </div>
  );
};

export default ServiceCard;
