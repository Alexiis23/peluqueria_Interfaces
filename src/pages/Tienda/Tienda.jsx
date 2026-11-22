/**
 * ==============================================================================
 * PÁGINA: Tienda.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTA PÁGINA?
 * Renderiza la sección de tienda online / catálogo de productos exclusivos del salón.
 * Dispone de una cabecera con el título y descripción de los cosméticos capilares,
 * y una cuadrícula (grid) interactiva que muestra cada producto mediante el componente
 * modular `ProductCard`.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - '../../data/productosData': Importa la lista `PRODUCTOS_DATA` con los datos de
 *   los cosméticos (nombre, descripción, precio, etiquetas y tipo de envase).
 * - '../../components/Productos/ProductCard': Componente hijo encargado de la maquetación
 *   y renderizado de cada tarjeta de producto.
 * - './Tienda.module.scss': Módulo de estilos SCSS para la disposición de la tienda y la rejilla.
 * - Es importado y renderizado por: 'src/App.jsx' en la ruta '/tienda'.
 * ==============================================================================
 */

import { PRODUCTOS_DATA } from '../../data/productosData';
import ProductCard from '../../components/Productos/ProductCard';
import styles from './Tienda.module.scss';

const Tienda = () => {
  return (
    <section className={styles.tienda}>
      <div className={styles.container}>
        {/* 1. Encabezado principal de la tienda con título y descripción */}
        <header className={styles.header}>
          <h1 className={styles.title}>PRODUCTOS EXCLUSIVOS</h1>
          <p className={styles.subtitle}>
            Selección curada de productos profesionales para prolongar la experiencia
            del salón en tu hogar.
          </p>
        </header>

        {/* 2. Cuadrícula dinámica: Mapea la lista de productos en componentes ProductCard */}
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
