import { HiOutlineShoppingBag } from 'react-icons/hi2';
import styles from './ProductCard.module.scss';

// Mockup visual elegante para los productos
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
  const { name, description, badge, inStock, price, type } = product;

  return (
    <article className={styles.card}>
      {/* Badges superiores */}
      <div className={styles.badgesRow}>
        {badge && <span className={styles.badgeHighlight}>{badge}</span>}
        {inStock && <span className={styles.badgeStock}>EN STOCK</span>}
      </div>

      {/* Visual del producto */}
      <ProductMockup type={type} name={name} />

      {/* Información del producto */}
      <div className={styles.info}>
        <h3 className={styles.title} title={name}>
          {name}
        </h3>
        <p className={styles.description}>{description}</p>
      </div>

      {/* Fila de precio */}
      <div className={styles.priceRow}>
        <span className={styles.priceLabel}>PRECIO</span>
        <span className={styles.priceValue}>{price}</span>
      </div>

      {/* Botón de compra */}
      <button type="button" className={styles.btnCart}>
        <HiOutlineShoppingBag className={styles.cartIcon} />
        <span>AÑADIR AL CARRITO</span>
      </button>
    </article>
  );
};

export default ProductCard;

