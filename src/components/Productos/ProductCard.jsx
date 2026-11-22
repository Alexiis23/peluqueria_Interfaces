/**
 * ==============================================================================
 * COMPONENTE: ProductCard.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE COMPONENTE?
 * Renderiza la tarjeta individual de un producto dentro de la tienda.
 * Incluye un submódulo visual (`ProductMockup`) que recrea el envase cosmético
 * en CSS según su tipo (bote, tarro, sérum con dosificador o pack dúo),
 * distintivos de estado (Bestseller, En stock), título, descripción comercial,
 * precio formateado y botón de acción para añadir al carrito.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - 'react-icons/hi2': Icono de bolsa de compra (`HiOutlineShoppingBag`).
 * - './ProductCard.module.scss': Estilos de la tarjeta, sombras y variantes visuales de producto.
 * - Es importado y renderizado por: 'src/pages/Tienda/Tienda.jsx'.
 *
 * PROPS QUE RECIBE:
 * - product: Objeto con los datos del artículo (name, description, badge, inStock, price, type).
 * ==============================================================================
 */

import { HiOutlineShoppingBag } from 'react-icons/hi2';
import styles from './ProductCard.module.scss';

/**
 * Subcomponente auxiliar interno: Simula visualmente el envase físico del producto
 * (bote alto, dosificador, tarro redondo, etc.) aplicando clases CSS dinámicas.
 * @param {string} type - Tipo de envase ('jar', 'jar-tall', 'pump-bottle', 'duo-bottles').
 * @param {string} name - Nombre completo del producto para mostrar la etiqueta de la marca.
 */
const ProductMockup = ({ type, name }) => {
  return (
    <div className={styles.imageWrapper}>
      <div className={`${styles.productVisual} ${styles[type] || ''}`}>
        <div className={styles.productBody}>
          <span className={styles.brandName}>TRUSS</span>
          <span className={styles.productShortName}>
            {name.replace('TRUSS ', '').replace('...', '')}
          </span>
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product }) => {
  // Desestructuración de las propiedades del objeto producto
  const { name, description, badge, inStock, price, type } = product;

  return (
    <article className={styles.card}>
      {/* 1. Distintivos superiores (ej: BESTSELLER, NUEVO, EN STOCK) */}
      <div className={styles.badgesRow}>
        {badge && <span className={styles.badgeHighlight}>{badge}</span>}
        {inStock && <span className={styles.badgeStock}>EN STOCK</span>}
      </div>

      {/* 2. Mockup visual estilizado del producto cosmético */}
      <ProductMockup type={type} name={name} />

      {/* 3. Bloque de texto descriptivo y nombre comercial */}
      <div className={styles.info}>
        <h3 className={styles.title} title={name}>
          {name}
        </h3>
        <p className={styles.description}>{description}</p>
      </div>

      {/* 4. Fila con el precio de venta al público */}
      <div className={styles.priceRow}>
        <span className={styles.priceLabel}>PRECIO</span>
        <span className={styles.priceValue}>{price}</span>
      </div>

      {/* 5. Botón interactivo para añadir el artículo al carrito de compras */}
      <button type="button" className={styles.btnCart}>
        <HiOutlineShoppingBag className={styles.cartIcon} />
        <span>AÑADIR AL CARRITO</span>
      </button>
    </article>
  );
};

export default ProductCard;
