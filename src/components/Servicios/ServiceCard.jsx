import styles from '../../pages/Servicios/Servicios.module.scss';

const ServiceCard = ({ icon, title, description, precio }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardIcon}>{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
      <span className={styles.cardPrecio}>{precio}</span>
    </div>
  );
};

export default ServiceCard;

