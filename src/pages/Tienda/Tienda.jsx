import { PRODUCTOS_DATA } from '../../data/productosData';
import ProductCard from '../../components/Productos/ProductCard';
import styles from './Tienda.module.scss';

const Tienda = () => {
  return (
    <section className={styles.tienda}>
      <div className={styles.container}>
        {/* Encabezado de la sección */}
        <header className={styles.header}>
          <h1 className={styles.title}>PRODUCTOS EXCLUSIVOS</h1>
          <p className={styles.subtitle}>
            Selección curada de productos profesionales para prolongar la experiencia
            del salón en tu hogar.
          </p>
        </header>

        {/* Grid de productos */}
        <div className={styles.grid}>
          {PRODUCTOS_DATA.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tienda;

